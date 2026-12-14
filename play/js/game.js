// Main Game Engine: 10-Level Campaign, Character Customization Studio (Ancient Emeralds ❖), Traps & Bosses

// ============================================================================
// 📺 GOOGLE ADMOB KULLANICI DOSTU AKILLI REKLAM SİSTEMİ YAPILANDIRMASI
// (Capacitor @capacitor-community/admob ile Native Android ve Tarayıcı Uyumlu)
// ============================================================================
const ADMOB_CONFIG = {
    appIdAndroid: "ca-app-pub-1366538011855586~4280227520",          // Google AdMob Uygulama ID'niz (Marinext 2100)
    rewardedAdUnitId: "ca-app-pub-1366538011855586/3303469030",      // Ödüllü Video Reklam Birimi ID'niz (Odullu_Reklam)
    interstitialAdUnitId: "ca-app-pub-1366538011855586/9340982515",  // Bölüm Sonu Geçiş Reklamı Birimi ID'niz (Gecis_Reklami)
    isTesting: false,                                                // Gerçek AdMob üretim kimlikleri aktif (internal/alpha'da otomatik true olur)
    interstitialEveryNLevels: 2,                                     // Her 2 bölüm zaferinde 1 kez akıllı geçiş reklamı
    minSecondsBetweenInterstitials: 120,                             // İki geçiş reklamı arası en az 2 dakika (120 sn)
    skipInterstitialAfterRewardedSeconds: 90                         // Oyuncu ödüllü reklam izlediyse 90 sn geçiş reklamı çıkmaz
};
window.ADMOB_CONFIG = ADMOB_CONFIG;

const MARINEXT_APP_VERSION_CODE = 93;
const MARINEXT_APP_VERSION_NAME = "1.8.16";
window.MARINEXT_APP_VERSION_CODE = MARINEXT_APP_VERSION_CODE;
const CURRENT_ECONOMY_VERSION = 2;
const TIME_EXTENSION_LADDER = [15, 20, 25, 30];

const TOURNAMENT_MILESTONES = [
    { id: "m_5", level: 5, stage: 1, coins: 60, emeralds: 12, crystals: 0, itemId: "skin_crimson", category: "skin", icon: "🩸" },
    { id: "m_10", level: 10, stage: 2, coins: 80, emeralds: 15, crystals: 30, itemId: "helmet_horns", category: "helmet", icon: "👹" },
    { id: "m_15", level: 15, stage: 3, coins: 100, emeralds: 18, crystals: 0, heroId: "soldier_1950", category: "hero", icon: "🎖️" },
    { id: "m_20", level: 20, stage: 4, coins: 120, emeralds: 20, crystals: 40, itemId: "cape_emerald", category: "cape", icon: "🍃" },
    { id: "m_25", level: 25, stage: 5, coins: 130, emeralds: 22, crystals: 0, itemId: "gear_dual", category: "backGear", icon: "⚔️" },
    { id: "m_30", level: 30, stage: 6, coins: 150, emeralds: 25, crystals: 50, itemId: "visor_cyclops", category: "visor", icon: "🔴" },
    { id: "m_35", level: 35, stage: 7, coins: 160, emeralds: 25, crystals: 0, itemId: "aura_stars", category: "aura", icon: "✨" },
    { id: "m_40", level: 40, stage: 8, coins: 180, emeralds: 30, crystals: 60, itemId: "helmet_viking", category: "helmet", icon: "🐂" },
    { id: "m_45", level: 45, stage: 9, coins: 190, emeralds: 30, crystals: 0, itemId: "skin_arctic", category: "skin", icon: "❄️" },
    { id: "m_50", level: 50, stage: 10, coins: 220, emeralds: 35, crystals: 75, itemId: "gear_bow", category: "backGear", icon: "🏹" },
    { id: "m_55", level: 55, stage: 11, coins: 230, emeralds: 35, crystals: 0, itemId: "cape_purple", category: "cape", icon: "⚡" },
    { id: "m_60", level: 60, stage: 12, coins: 250, emeralds: 40, crystals: 85, itemId: "visor_shades", category: "visor", icon: "🕶" },
    { id: "m_65", level: 65, stage: 13, coins: 260, emeralds: 40, crystals: 0, itemId: "aura_sakura", category: "aura", icon: "🌸" },
    { id: "m_70", level: 70, stage: 14, coins: 280, emeralds: 45, crystals: 95, itemId: "helmet_spartan", category: "helmet", icon: "🏛" },
    { id: "m_75", level: 75, stage: 15, coins: 300, emeralds: 45, crystals: 0, itemId: "skin_stealth", category: "skin", icon: "⚔️" },
    { id: "m_80", level: 80, stage: 16, coins: 320, emeralds: 50, crystals: 110, itemId: "gear_greatsword", category: "backGear", icon: "🗡️" },
    { id: "m_85", level: 85, stage: 17, coins: 340, emeralds: 50, crystals: 0, itemId: "visor_sharingan", category: "visor", icon: "👁️" },
    { id: "m_90", level: 90, stage: 18, coins: 360, emeralds: 55, crystals: 120, itemId: "aura_fire", category: "aura", icon: "🔥" },
    { id: "m_95", level: 95, stage: 19, coins: 380, emeralds: 60, crystals: 0, itemId: "helmet_crown", category: "helmet", icon: "👑" },
    { id: "m_100", level: 100, stage: 20, coins: 450, emeralds: 75, crystals: 150, itemId: "cape_crimson", category: "cape", icon: "🩸" },
    { id: "m_105", level: 105, stage: 21, coins: 420, emeralds: 65, crystals: 0, itemId: "skin_magma", category: "skin", icon: "🌋" },
    { id: "m_110", level: 110, stage: 22, coins: 460, emeralds: 75, crystals: 160, itemId: "gear_jetpack", category: "backGear", icon: "🚀" },
    { id: "m_115", level: 115, stage: 23, coins: 480, emeralds: 80, crystals: 0, itemId: "helmet_skull", category: "helmet", icon: "💀" },
    { id: "m_120", level: 120, stage: 24, coins: 520, emeralds: 85, crystals: 175, itemId: "aura_lightning", category: "aura", icon: "⚡" },
    { id: "m_125", level: 125, stage: 25, coins: 540, emeralds: 90, crystals: 0, itemId: "visor_void", category: "visor", icon: "🕳" },
    { id: "m_130", level: 130, stage: 26, coins: 580, emeralds: 95, crystals: 190, itemId: "skin_gold", category: "skin", icon: "🌟" },
    { id: "m_135", level: 135, stage: 27, coins: 600, emeralds: 100, crystals: 0, itemId: "gear_wings", category: "backGear", icon: "🪽" },
    { id: "m_140", level: 140, stage: 28, coins: 650, emeralds: 110, crystals: 210, itemId: "helmet_flames", category: "helmet", icon: "🔥" },
    { id: "m_145", level: 145, stage: 29, coins: 700, emeralds: 120, crystals: 0, itemId: "skin_rainbow", category: "skin", icon: "🌈" },
    { id: "m_150", level: 150, stage: 30, coins: 900, emeralds: 150, crystals: 250, itemId: "cape_rainbow", category: "cape", icon: "🌈" }
];

const HERO_CHARACTERS_CATALOG = [
    {
        id: "default",
        icon: "⚔️",
        title: "Siber Gölge Şövalye (Varsayılan)",
        faceDesc: "Yüz Tipi: Neon Lazer Vizörlü Siber Maske",
        perkDesc: "⚡ Dengeli Çeviklik: +%5 Koşu Hızı & Standart Siber Zırh",
        bonuses: { speedBonus: 0.25 },
        desc: "Standart gelecek çağı zırhlı siber şövalye görünümü.",
        cost: 0,
        reqWorld: 1
    },
    {
        id: "soldier_1950",
        icon: "🎖️",
        title: "1950 Asker Kıyafeti",
        faceDesc: "Yüz Tipi: 1950'ler Kalın Bıyıklı & Sert Çeneli Gazi Yüzü",
        perkDesc: "🛡️ Gazi Direnci: Hasar Sonrası +%30 Daha Uzun Dokunulmazlık Süresi",
        bonuses: { invulnBonus: 20, speedBonus: 0.2 },
        desc: "1950 dönemi haki yün üniforma, çapraz deri kayış, fileli M1 çelik miğfer ve ahşap dipçikli tüfek.",
        cost: 120,
        reqWorld: 2
    },
    {
        id: "soldier_modern",
        icon: "🎯",
        title: "Şimdi Kullanılan Asker Kıyafeti",
        faceDesc: "Yüz Tipi: Kamuflaj Boyalı & Taktik Sakallı Komando Yüzü",
        perkDesc: "🔥 Taktik Komando: +%20 Hızlı Ateş Topu Dolumu & +%8 Koşu Hızı",
        bonuses: { fireCooldownReduction: 4, speedBonus: 0.42 },
        desc: "Modern dijital kamuflaj, MOLLE hücum yeleği, telsiz anteni ve 4'lü gece görüşlü (NVG) FAST balistik kask.",
        cost: 220,
        reqWorld: 2
    },
    {
        id: "rich_tycoon",
        icon: "🎩",
        title: "Zengin Kıyafeti",
        faceDesc: "Yüz Tipi: Altın Monokl Gözlüklü & İnce Bıyıklı Milyarder Yüzü",
        perkDesc: "🪙 Altın Mıknatısı: +%45 Ekstra Coin Şansı & +%25 Skor Çarpanı",
        bonuses: { coinBonusChance: 0.45, scoreMult: 0.25, hasMagnet: true, magnetRadiusBonus: 45 },
        desc: "Özel dikim kruvaze siyah smokin, kırmızı ipek kravat, altın cep saati zinciri, altın baston ve silindir şapka.",
        cost: 340,
        reqWorld: 3
    },
    {
        id: "ottoman_pasha",
        icon: "⚔️",
        title: "Osmanlı Paşası Kıyafeti",
        faceDesc: "Yüz Tipi: Gür Burma Pala Bıyıklı & Paşa Sakallı Vakur Yüz",
        perkDesc: "🛡️ Paşa Kalkanı: Bölüme Koruyucu Kalkan İle Başlama & +%20 Skor",
        bonuses: { startShield: true, scoreMult: 0.2 },
        desc: "Altın sırma işlemeli tören üniforması, saçaklı altın apoletler, Osmanlı nişanı, kılıç ve siyah püsküllü bordo fes.",
        cost: 460,
        reqWorld: 4
    },
    {
        id: "royal_king",
        icon: "👑",
        title: "Kral Kıyafeti",
        faceDesc: "Yüz Tipi: Uzun Gür Kral Sakallı & Mavi Gözlü Hükümdar Yüzü",
        perkDesc: "👑 Kraliyet Serveti: +1 Ekstra Can (♥) & +%35 Hazine/Skor Çarpanı",
        bonuses: { extraHearts: 1, scoreMult: 0.35, coinBonusChance: 0.3 },
        desc: "Kakım kürklü kızıl kraliyet pelerini, altın işlemeli mor tunik, kraliyet asası ve mücevherli altın kral tacı.",
        cost: 1100,
        reqWorld: 9
    },
    {
        id: "yavuz_sultan_selim",
        icon: "🕌",
        title: "Yavuz Sultan Selim Kıyafeti",
        faceDesc: "Yüz Tipi: Sakalsız Keskin Çene, Uzun Sarkık Pala Bıyık & İnci Küpe",
        perkDesc: "🔥 Hünkar Kudreti: +1 Can (♥), Plazma Ateşiyle Başlama & +%12 Hız",
        bonuses: { extraHearts: 1, startFire: true, speedBonus: 0.6, scoreMult: 0.3 },
        desc: "Tarihi portreye birebir: Samur kürklü altın işlemeli kırmızı Hünkar Kaftanı ve sorguçlu burmalı Tac-ı Selimi sarığı!",
        cost: 1700,
        reqWorld: 13,
        vipEarlyAccess: true
    },
    {
        id: "fatih_sultan_mehmet",
        icon: "🏰",
        title: "Fatih Sultan Mehmet Kıyafeti",
        faceDesc: "Yüz Tipi: Kemerli Burun, Genç Hünkar Sakalı & Kıvrık Bıyık",
        perkDesc: "👑 Cihan Fatihi: +1 Can (♥), Başlangıç Kalkanı + Ateşi & +%40 Skor",
        bonuses: { extraHearts: 1, startShield: true, startFire: true, scoreMult: 0.4 },
        desc: "İstanbul'un Fatihi: Altın sırma işlemeli kızıl-lacivert Hünkar Kaftanı, beyaz İmparatorluk Destar Sarığı ve Fetih Kılıcı!",
        cost: 1800,
        reqWorld: 14,
        vipEarlyAccess: true
    },
    {
        id: "janissary_aga",
        icon: "🗡️",
        title: "Yeniçeri Ağası Kıyafeti",
        faceDesc: "Yüz Tipi: Uzun Pala Bıyıklı & Keskin Bakışlı Yeniçeri Yüzü",
        perkDesc: "⚔️ Yatağan Çevikliği: +%14 Koşu Hızı & +%6 Yüksek Zıplama Gücü",
        bonuses: { speedBonus: 0.72, jumpMultBonus: 0.06 },
        desc: "Altın tüylüklü ve kaşıklıklı beyaz keçe Yeniçeri Börkü, kırmızı dolama kaftan ve keskin Osmanlı Yatağan kılıcı!",
        cost: 680,
        reqWorld: 6
    },
    {
        id: "mete_han",
        icon: "🏹",
        title: "Mete Han (Bozkır Kağanı)",
        faceDesc: "Yüz Tipi: Bozkır Savaşçısı Pala Bıyığı & Kartal Bakışlı Yüz",
        perkDesc: "🏹 Bozkır Rüzgarı: Üçlü Zıplama (3x Jump), +%15 Hız & Hızlı Atış",
        bonuses: { extraJumps: 1, speedBonus: 0.78, fireCooldownReduction: 5 },
        desc: "Kurt kürklü bozkır zırhı, çift kartal tüylü altın tolga başlık, ok sadağı ve ıslıklı Türk kurma yayı!",
        cost: 1400,
        reqWorld: 11,
        vipEarlyAccess: true
    },
    {
        id: "cyber_shogun",
        icon: "👹",
        title: "Siber Şogun Samuray",
        faceDesc: "Yüz Tipi: Kırmızı-Siyah Menpo Savaş Maskesi & Lazer Gözler",
        perkDesc: "⚡ Plazma Refleks: Havada Keskin Manevra, +%12 Hız & Kalkan Başlangıcı",
        bonuses: { airControlBonus: 0.35, speedBonus: 0.62, startShield: true },
        desc: "Altın boynuzlu Kabuto samuray miğferi, neon O-Yoroi zırhı ve parlayan plazma katanası!",
        cost: 820,
        reqWorld: 7
    },
    {
        id: "cosmic_astronaut",
        icon: "👨‍🚀",
        title: "Kozmik Astronot (EVA-2100)",
        faceDesc: "Yüz Tipi: Altın Yansımalı Tam Küre Uzay Kaskı Vizörü",
        perkDesc: "🌌 Sıfır Yerçekimi Süzülüşü: Havada Yavaş Süzülme (Glide) & +%8 Zıplama",
        bonuses: { hasGlide: true, jumpMultBonus: 0.08, airControlBonus: 0.3 },
        desc: "Derin uzay görevleri için basınçlı beyaz EVA astronot zırhı, yaşam destek çantası ve altın güneş vizörü!",
        cost: 580,
        reqWorld: 5
    },
    {
        id: "ice_valkyrie",
        icon: "❄️",
        title: "Kuzeyli Buz Valkyrie",
        faceDesc: "Yüz Tipi: Platin Örgülü Saçlar & Buz Mavisi Gözler",
        perkDesc: "🪽 Valkyrie Kanatları: Havada Süzülme (Glide), Kalkan & +%12 Hız",
        bonuses: { hasGlide: true, startShield: true, speedBonus: 0.62 },
        desc: "Kanatlı gümüş Valkyrie miğferi, kristal buz pelerini, Kuzey zırhı ve dondurucu buz mızrağı!",
        cost: 1250,
        reqWorld: 10
    },
    {
        id: "golden_pharaoh",
        icon: "☀️",
        title: "Altın Firavun (Güneş Kralı)",
        faceDesc: "Yüz Tipi: Sürmeli Gözler & Altın Firavun Sakalı",
        perkDesc: "☀️ Güneş Hazinesi: Otomatik Zümrüt/Kristal Mıknatısı & +%50 Coin Şansı",
        bonuses: { hasMagnet: true, magnetRadiusBonus: 85, coinBonusChance: 0.5, scoreMult: 0.3 },
        desc: "Kobra armalı mavi-altın Nemes başlığı, geniş altın yaka zırhı ve parlayan Güneş Asası!",
        cost: 1550,
        reqWorld: 12,
        vipEarlyAccess: true
    },
    {
        id: "spartan_gladiator",
        icon: "🛡️",
        title: "Spartalı Komutan (Leonidas)",
        faceDesc: "Yüz Tipi: Savaş Sakallı & Sert Çeneli Spartalı Yüzü",
        perkDesc: "🛡️ Sparta Kalkanı: +1 Ekstra Can (♥) & Hasar Sonrası Uzun Korumalı Zırh",
        bonuses: { extraHearts: 1, invulnBonus: 25, speedBonus: 0.45 },
        desc: "Kızıl at kılı sorguçlu bronz Korint miğferi, kırmızı Sparta pelerini, yuvarlak kalkan ve mızrak!",
        cost: 950,
        reqWorld: 8
    },
    {
        id: "vip_quantum_emperor",
        icon: "👑",
        title: "Altın Kuantum İmparator",
        faceDesc: "Yüz Tipi: Holografik Kuantum Vizör & Altın İmparator Zırhı",
        perkDesc: "👑 VIP İmparator: Süper Hazine Mıknatısı (+110px), Başlangıç Kalkanı & +%50 Skor/Coin",
        bonuses: { hasMagnet: true, magnetRadiusBonus: 110, startShield: true, scoreMult: 0.5, coinBonusChance: 0.45, speedBonus: 0.65 },
        desc: "Yüzen 3 sivri uçlu altın holografik taç, obsidyen-altın kuantum zırhı ve yörüngeli Kuantum İmparatorluk Asası!",
        cost: 0,
        vipOnly: true
    },
    {
        id: "vip_cyber_phoenix",
        icon: "🔥",
        title: "Siber Anka Şövalyesi",
        faceDesc: "Yüz Tipi: Kor Alev Gözler & Kızıl Anka Gaga Miğfer",
        perkDesc: "🔥 Anka Dirilişi: Bölüm Başı 1x Otomatik Canlanma + Süzülme + 3x Zıplama + Hızlı Ateş",
        bonuses: { phoenixAutoRevive: true, hasGlide: true, extraJumps: 1, fireCooldownReduction: 6, startFire: true, speedBonus: 0.72, airControlBonus: 0.35 },
        desc: "Küllerinden doğan ateş kanatlı efsanevi VIP şövalye! Düştüğünde veya yenildiğinde bölüm başına 1 kez kalkanıyla küllerinden dirilir!",
        cost: 0,
        vipOnly: true
    },
    {
        id: "vip_celestial_sultan",
        icon: "🌙",
        title: "Yıldızlar Sultanı (Göksel Han)",
        faceDesc: "Yüz Tipi: Gök Hilal Holografik Sarık & Haşmetli Sultan Sakalı",
        perkDesc: "🌙 Göksel Hilal: +1 Can (♥), Kalkan + Ateş + Süper Mıknatıs (+95px) & +%45 Skor",
        bonuses: { extraHearts: 1, startShield: true, startFire: true, hasMagnet: true, magnetRadiusBonus: 95, scoreMult: 0.45 },
        desc: "Gece laciverti-altın kürklü kaftanı, yıldızlı uzay pelerini ve parlayan Göksel Hilal Palasıyla kozmik hükümdar!",
        cost: 0,
        vipOnly: true
    },
    {
        id: "vip_shadow_dragon",
        icon: "🐉",
        title: "Gölge Ejder Lordu",
        faceDesc: "Yüz Tipi: Obsidyen Ejderha Pulu Maske & Zümrüt Alev Gözler",
        perkDesc: "🐉 Ejder Gücü: 3x Zıplama + Süzülme + Uzun Korumalı Zırh & Hızlı Ateş Topu",
        bonuses: { extraJumps: 1, hasGlide: true, invulnBonus: 35, speedBonus: 0.75, fireCooldownReduction: 6, scoreMult: 0.35 },
        desc: "Kıvrımlı zümrüt-altın ejder boynuzları, siber ejderha kanatları ve Ejder Dişi Büyük Kılıcıyla efsanevi VIP savaşçı!",
        cost: 0,
        vipOnly: true
    }
];

const SHOP_CATALOG = [
    {
        id: "heart1",
        type: "upgrade",
        icon: "🛡️",
        title: "Titanyum Zırh & +1 Ekstra Can",
        desc: "Maksimum canını +1 kalp (♥) artırır ve hasar sonrası koruyucu dokunulmazlık süresini uzatır!",
        perkDesc: "❤️ +1 Maksimum Can & +20 Kare Dokunulmazlık",
        vipMk2Desc: "❤️ +1 Maksimum Can & +38 Kare Zırh Koruması",
        cost: 60,
        reqWorld: 1
    },
    {
        id: "heart2",
        type: "upgrade",
        icon: "⚡",
        title: "Kuantum Hava Kontrolü & Zıplama",
        desc: "Havada +%35 daha keskin manevra ve +%6 daha yüksek sıçrama dengesi sağlar!",
        perkDesc: "🚀 +%6 Yüksek Zıplama & +%35 Hava Kontrolü",
        vipMk2Desc: "🚀 +%10 Yüksek Zıplama & +%50 Keskin Hava Kontrolü",
        cost: 160,
        reqWorld: 3
    },
    {
        id: "heart3",
        type: "upgrade",
        icon: "💎",
        title: "Kristal, Coin & Skor Çarpanı",
        desc: "Toplanan her Kristal, Coin ve Zümrütten +%25 ekstra bonus skor ve ekstra Coin kazandırır!",
        perkDesc: "💎 +%25 Skor Çarpanı & +%25 Ekstra Coin Şansı",
        vipMk2Desc: "💎 +%55 Skor Çarpanı & +%55 Ekstra Coin Şansı",
        cost: 320,
        reqWorld: 5
    },
    {
        id: "startShield",
        type: "upgrade",
        icon: "🛡",
        title: "Başlangıç Aether Kalkanı",
        desc: "Her bölüme otomatik koruyucu kalkan ile başla!",
        perkDesc: "🛡 Her Bölüme Koruyucu Kalkan İle Başla",
        vipMk2Desc: "🛡 Başlangıç Kalkanı + 22 Kare Ekstra Dokunulmazlık",
        cost: 90,
        reqWorld: 2
    },
    {
        id: "startFire",
        type: "upgrade",
        icon: "🔥",
        title: "Başlangıç Plazma Ateşi",
        desc: "Her bölüme doğrudan Ateş Topu gücüyle başla!",
        perkDesc: "🔥 Her Bölüme Ateş Topu Gücüyle Başla",
        vipMk2Desc: "🔥 Başlangıç Ateşi + %18 Daha Seri Ateş Topu",
        cost: 210,
        reqWorld: 3
    },
    {
        id: "speedBoots",
        type: "upgrade",
        icon: "👢",
        title: "Hiper-Hız Çizmeleri",
        desc: "Kalıcı olarak %14 daha hızlı koş (VIP MK-II ile +%24 Süper Hız)!",
        perkDesc: "👢 +%14 Kalıcı Koşu Hızı Artışı",
        vipMk2Desc: "👢 +%24 Süper Koşu Hızı & Yüksek Hız Tavanı",
        cost: 120,
        reqWorld: 2
    },
    {
        id: "emeraldMagnet",
        type: "upgrade",
        icon: "🧲",
        title: "Antik Zümrüt & Kristal Mıknatısı",
        desc: "Yakındaki tüm gerçek Kristal, Coin ve Antik Zümrütleri otomatik kendine çeker!",
        perkDesc: "🧲 160px Hazine Mıknatısı (Sahte Zümrütleri Çekmez)",
        vipMk2Desc: "🧲 260px Geniş Alan Süper Hazine Mıknatısı",
        cost: 260,
        reqWorld: 4
    },
    {
        id: "tripleJump",
        type: "upgrade",
        icon: "🚀",
        title: "Üçlü Zıplama Modülü (Triple Jump)",
        desc: "Havada 2 yerine tam 3 kez zıplayabilme yeteneği!",
        perkDesc: "🚀 Havada 3 Kez Zıplama (Triple Jump)",
        vipMk2Desc: "🚀 Üçlü Zıplama + Havada Süzülme & +%4 İvme",
        cost: 420,
        reqWorld: 6
    },
    {
        id: "vip_quantum_core",
        type: "upgrade",
        icon: "👑",
        title: "VIP Kuantum Güç Çekirdeği",
        desc: "VIP Pass ile ücretsiz açılır; dilediğin an aktif edip kapatabilirsin: ekstra skor, coin şansı, geniş hazine mıknatısı ve zırh koruması!",
        perkDesc: "👑 VIP Dahil (Aç/Kapat): +%25 Skor/Coin, +60px Mıknatıs & +15 Kare Koruma",
        cost: 0,
        vipOnly: true
    },
    {
        id: "vip_plasma_overdrive",
        type: "upgrade",
        icon: "⚡",
        title: "VIP Plazma Aşırı Yükleme",
        desc: "VIP Pass ile ücretsiz açılır; dilediğin an aktif edip kapatabilirsin: daha yüksek koşu hızı, keskin hava manevrası ve seri ateş topu!",
        perkDesc: "⚡ VIP Dahil (Aç/Kapat): +%10 Hız, +%15 Hava Kontrolü & -%16 Ateş Bekleme",
        cost: 0,
        vipOnly: true
    },
    {
        id: "vip_phoenix_core",
        type: "upgrade",
        icon: "🐦‍🔥",
        title: "VIP Anka Yeniden Doğuş Çekirdeği",
        desc: "VIP Pass ile ücretsiz açılır; aktif ettiğinde bölüm başına 1 kez ölümcül darbede kalkanla küllerinden otomatik dirilirsin!",
        perkDesc: "🐦‍🔥 VIP Dahil (Aç/Kapat): Bölüm Başı 1x Otomatik Anka Dirilişi + Kalkan",
        cost: 0,
        vipOnly: true
    }
];

// 66 Visual Character Customization Items across 6 Visual Categories (+ 11 Upgrades = 77 Total)
const CUSTOMIZE_CATALOG = [
    // ================= 1. HELMETS (12 Çeşit) =================
    { id: "helmet_crest", category: "helmet", value: "crest", icon: "👑", title: "Şövalye Tepeliği", desc: "Klasik aerodinamik siber şövalye miğferi.", cost: 0, reqWorld: 1 },
    { id: "helmet_horns", category: "helmet", value: "horns", icon: "👹", title: "Samuray Boynuzları", desc: "Karanlık savaşçılara özel kıvrımlı neon boynuzlar.", cost: 12, reqWorld: 1 },
    { id: "helmet_viking", category: "helmet", value: "viking", icon: "🐂", title: "Kuzeyli Viking Boynuzu", desc: "Yana doğru açılan dev kemik savaş boynuzları.", cost: 25, reqWorld: 4 },
    { id: "helmet_ronin", category: "helmet", value: "ronin", icon: "⛩", title: "Gölge Ronin Şapkası", desc: "Geniş kenarlı neon bambu suikastçı şapkası.", cost: 35, reqWorld: 3 },
    { id: "helmet_wolf", category: "helmet", value: "wolf", icon: "🐺", title: "Siber Kurt Başlığı", desc: "Sivri kulaklı mekanik alfa kurt miğferi.", cost: 45, reqWorld: 4 },
    { id: "helmet_spartan", category: "helmet", value: "spartan", icon: "🏛", title: "Spartalı Komutan sorgucu", desc: "Gür kızıl tüylü antik gladyatör sorgucu.", cost: 60, reqWorld: 7 },
    { id: "helmet_antennas", category: "helmet", value: "antennas", icon: "🤖", title: "Siber Mecha Antenleri", desc: "Uçlarında enerji küreleri parlayan çift mecha anteni.", cost: 75, reqWorld: 6 },
    { id: "helmet_crown", category: "helmet", value: "crown", icon: "👑", title: "İmparatorluk Tacı", desc: "Parlayan saf altın ve yakut kraliyet tacı.", cost: 95, reqWorld: 10 },
    { id: "helmet_wizard", category: "helmet", value: "wizard", icon: "🧙", title: "Karanlık Büyücü Şapkası", desc: "Altın kemerli mistik büyücü şapkası.", cost: 110, reqWorld: 9 },
    { id: "helmet_skull", category: "helmet", value: "skull", icon: "💀", title: "Hayalet Kurukafa Maskesi", desc: "Korkutucu kemik zırhlı ölüm şövalyesi başlığı.", cost: 125, reqWorld: 12 },
    { id: "helmet_halo", category: "helmet", value: "halo", icon: "😇", title: "Siber Başmelek Halkası", desc: "Miğferin üstünde süzülen kutsal enerji halkası.", cost: 145, reqWorld: 13 },
    { id: "helmet_flames", category: "helmet", value: "flames", icon: "🔥", title: "Cehennem Alevi Tacı", desc: "Başı tamamen saran canlı plazma alevleri!", cost: 165, reqWorld: 14 },

    // ================= 2. BACK WEAPONS & WINGS (12 Çeşit) =================
    { id: "gear_katana", category: "backGear", value: "katana", icon: "🗡", title: "Plazma Katana", desc: "Sırtta taşınan keskin enerji kılıcı.", cost: 0, reqWorld: 1 },
    { id: "gear_dual", category: "backGear", value: "dual_blades", icon: "⚔️", title: "Çift Lazer Hançeri", desc: "Çapraz kuşanılmış çift suikastçı bıçağı.", cost: 15, reqWorld: 3 },
    { id: "gear_bow", category: "backGear", value: "bow", icon: "🏹", title: "Neon Avcı Yayı", desc: "Enerji kirişli siber okçu yayı.", cost: 28, reqWorld: 5 },
    { id: "gear_axe", category: "backGear", value: "axe", icon: "🪓", title: "Dev Savaş Baltası", desc: "Ağır zırhları parçalayan çift taraflı cellat baltası.", cost: 40, reqWorld: 3 },
    { id: "gear_greatsword", category: "backGear", value: "greatsword", icon: "🗡️", title: "Titan Dev Kılıcı", desc: "Boyundan büyük rün işlemeli devasa şövalye kılıcı.", cost: 55, reqWorld: 8 },
    { id: "gear_scythe", category: "backGear", value: "scythe", icon: "⚰️", title: "Ölüm Meleği Tırpanı", desc: "Karanlık enerji yayan dev hilal tırpan.", cost: 70, reqWorld: 5 },
    { id: "gear_shuriken", category: "backGear", value: "shuriken", icon: "✴️", title: "Dönen Dev Ninja Yıldızı", desc: "Sırtın arkasında sürekli dönen dev enerji shuriken'i!", cost: 85, reqWorld: 7 },
    { id: "gear_jetpack", category: "backGear", value: "jetpack", icon: "🚀", title: "Çift Türbinli Jetpack", desc: "Altından sürekli mavi-turuncu roket ateşi püskürten jet çantası!", cost: 105, reqWorld: 11 },
    { id: "gear_spider", category: "backGear", value: "spider_legs", icon: "🕷", title: "Mekanik Örümcek Kolları", desc: "Sırttan çıkan 4 adet hareketli biyo-mekanik pençe bacak!", cost: 120, reqWorld: 10 },
    { id: "gear_wings", category: "backGear", value: "wings", icon: "🪽", title: "Siber Enerji Kanatları", desc: "Koşarken ve zıplarken çırpınan plazma kanatlar.", cost: 140, reqWorld: 14 },
    { id: "gear_dragon", category: "backGear", value: "dragon_wings", icon: "🐲", title: "Kızıl Ejderha Kanatları", desc: "Pençeli ve zarlı devasa karanlık ejderha kanatları.", cost: 160, reqWorld: 13 },
    { id: "gear_angel", category: "backGear", value: "angel_wings", icon: "👼", title: "Kutsal Başmelek Kanatları", desc: "Altın ve saf beyaz tüylerden oluşan ihtişamlı melek kanatları.", cost: 180, reqWorld: 15 },

    // ================= 3. ARMOR SKINS (12 Çeşit) =================
    { id: "skin_cyan", category: "skin", value: "cyan", icon: "💠", title: "Gölge Mavisi", desc: "Klasik neon mavi mağara şövalyesi zırhı.", cost: 0, reqWorld: 1 },
    { id: "skin_crimson", category: "skin", value: "crimson", icon: "🩸", title: "Kızıl Baron", desc: "Kızıl neon ve koyu yakut zırh kaplaması.", cost: 10, reqWorld: 1 },
    { id: "skin_emerald", category: "skin", value: "emerald", icon: "❇️", title: "Zümrüt Suikastçı", desc: "Antik zümrüt parıltılı orman muhafızı zırhı.", cost: 22, reqWorld: 2 },
    { id: "skin_arctic", category: "skin", value: "arctic", icon: "❄️", title: "Buzul Şövalyesi", desc: "Saf beyaz ve buz mavisi kristal zırh.", cost: 34, reqWorld: 5 },
    { id: "skin_toxic", category: "skin", value: "toxic", icon: "☣️", title: "Radyoaktif Biyo-Zırh", desc: "Fosforlu asit yeşili siber-simbiyot zırhı.", cost: 48, reqWorld: 4 },
    { id: "skin_sakura", category: "skin", value: "sakura", icon: "🌸", title: "Pembe Samuray (Sakura)", desc: "Kiraz çiçeği pembesi ve bordo samuray zırhı.", cost: 62, reqWorld: 5 },
    { id: "skin_stealth", category: "skin", value: "stealth", icon: "⚔️", title: "Gece Hayaleti (Stealth)", desc: "Mat karbon siyahı ve gümüş gizli operasyon zırhı.", cost: 78, reqWorld: 8 },
    { id: "skin_violet", category: "skin", value: "violet", icon: "🔮", title: "Boşluk Muhafızı", desc: "Derin mor neon enerji zırhı.", cost: 95, reqWorld: 8 },
    { id: "skin_magma", category: "skin", value: "magma", icon: "🌋", title: "Magma Titanı", desc: "Erimiş lav turuncusu ve volkanik kaya zırhı.", cost: 115, reqWorld: 11 },
    { id: "skin_galaxy", category: "skin", value: "galaxy", icon: "🌌", title: "Kozmik Galaksi", desc: "Yıldız tozu pembesi ve derin uzay laciverti zırh.", cost: 135, reqWorld: 11 },
    { id: "skin_gold", category: "skin", value: "gold", icon: "🌟", title: "Altın Hükümdar", desc: "Efsanevi 24 ayar altın kaplama imparator zırhı.", cost: 155, reqWorld: 13 },
    { id: "skin_rainbow", category: "skin", value: "rainbow", icon: "🌈", title: "RGB Gökkuşağı (Canlı Renk)", desc: "Oyun içinde saniye saniye renk değiştiren efsanevi RGB zırh!", cost: 175, reqWorld: 15 },

    // ================= 4. VISORS & EYES (10 Çeşit) =================
    { id: "visor_slit", category: "visor", value: "slit", icon: "➖", title: "Klasik Şövalye Vizörü", desc: "Yatay keskin lazer vizör çizgisi.", cost: 0, reqWorld: 1 },
    { id: "visor_cyclops", category: "visor", value: "cyclops", icon: "🔴", title: "Tepegöz Lazer Merceği", desc: "Ortada parlayan tekil hedefleme merceği.", cost: 10, reqWorld: 3 },
    { id: "visor_dual", category: "visor", value: "dual_eyes", icon: "👀", title: "Çift Avcı Gözü", desc: "Karanlıkta parlayan yırtıcı çift göz.", cost: 18, reqWorld: 2 },
    { id: "visor_x", category: "visor", value: "x_visor", icon: "✖️", title: "X-Suikastçı Vizörü", desc: "Çapraz kesik neon X işareti.", cost: 30, reqWorld: 3 },
    { id: "visor_shades", category: "visor", value: "shades", icon: "🕶", title: "Siber Güneş Gözlüğü", desc: "Parlak yansımalı havalı siberpunk gözlük.", cost: 44, reqWorld: 6 },
    { id: "visor_robo", category: "visor", value: "robo_grid", icon: "📟", title: "Dijital Matrix Izgarası", desc: "4 noktalı taktiksel robotik sensör ekranı.", cost: 58, reqWorld: 5 },
    { id: "visor_heart", category: "visor", value: "heart_visor", icon: "💗", title: "Neon Kalp Gözü", desc: "Parlayan pembe kalp şeklinde vizör.", cost: 75, reqWorld: 7 },
    { id: "visor_sharingan", category: "visor", value: "sharingan", icon: "👁️", title: "Kızıl Mistik Göz", desc: "Hipnotize edici kızıl halka göz.", cost: 95, reqWorld: 9 },
    { id: "visor_flame", category: "visor", value: "flame_eyes", icon: "🔥", title: "Alev Saçan Gözler", desc: "Vizörden dışarı taşan öfkeli ateş izleri.", cost: 115, reqWorld: 11 },
    { id: "visor_void", category: "visor", value: "void_gaze", icon: "🕳", title: "Üçlü Boşluk Gözü", desc: "Alında üçüncü göz açan karanlık enerji bakışı.", cost: 140, reqWorld: 13 },

    // ================= 5. AURAS & EFFECTS (10 Çeşit) =================
    { id: "aura_none", category: "aura", value: "none", icon: "⭕", title: "Aura Yok", desc: "Sade görünüm, ekstra efekt yok.", cost: 0, reqWorld: 1 },
    { id: "aura_stars", category: "aura", value: "stars", icon: "✨", title: "Yıldız Tozu Parıltısı", desc: "Karakterin etrafında dönen altın yıldız kristalleri.", cost: 16, reqWorld: 4 },
    { id: "aura_sakura", category: "aura", value: "sakura_petals", icon: "🌸", title: "Sakura Yaprak Fırtınası", desc: "Etrafında uçuşan pembe kiraz çiçeği yaprakları.", cost: 28, reqWorld: 7 },
    { id: "aura_dark", category: "aura", value: "dark_mist", icon: "🌑", title: "Karanlık Gölge Sisi", desc: "Ayaklardan yükselen gizemli mor-siyah gölge dumanı.", cost: 42, reqWorld: 3 },
    { id: "aura_emerald", category: "aura", value: "emerald_rain", icon: "❖", title: "Antik Zümrüt Yağmuru", desc: "Karakterin etrafında süzülen mini zümrüt kristalleri.", cost: 58, reqWorld: 5 },
    { id: "aura_fire", category: "aura", value: "fire_aura", icon: "🔥", title: "Süper Saiyan Alev Aurası", desc: "Karakteri tamamen saran yükselen alev dalgaları!", cost: 76, reqWorld: 9 },
    { id: "aura_lightning", category: "aura", value: "lightning", icon: "⚡", title: "Yıldırım & Elektrik Alanı", desc: "Zırhın etrafında çakan yüksek voltajlı şimşekler!", cost: 95, reqWorld: 12 },
    { id: "aura_souls", category: "aura", value: "soul_orbs", icon: "🔮", title: "Mistik Ruh Küreleri", desc: "Yörüngede dönen 3 adet koruyucu hayalet küresi.", cost: 115, reqWorld: 11 },
    { id: "aura_cyber", category: "aura", value: "cyber_rings", icon: "🪐", title: "Hologram Siber Halkalar", desc: "Karakteri tarayan çift katmanlı neon enerji çemberi.", cost: 140, reqWorld: 13 },
    { id: "aura_rainbow", category: "aura", value: "rainbow_trail", icon: "🌈", title: "Kozmik Gökkuşağı Aurası", desc: "Renk değiştiren üçlü prizma enerji halkası!", cost: 165, reqWorld: 15 },

    // ================= 6. CAPES (10 Çeşit) =================
    { id: "cape_pink", category: "cape", value: "#ff2a85", icon: "🧣", title: "Neon Pembe Pelerin", desc: "Klasik yüksek kontrastlı pembe pelerin.", cost: 0, reqWorld: 1 },
    { id: "cape_gold", category: "cape", value: "#ffd166", icon: "🔥", title: "Altın Alev Pelerin", desc: "Parlayan altın sarısı kraliyet pelerini.", cost: 10, reqWorld: 1 },
    { id: "cape_emerald", category: "cape", value: "#06d6a0", icon: "🍃", title: "Zümrüt Yeşili Pelerin", desc: "Biyolüminesan yeşil pelerin.", cost: 20, reqWorld: 2 },
    { id: "cape_cyan", category: "cape", value: "#00f2fe", icon: "❄️", title: "Buz Mavisi Pelerin", desc: "Soğuk plazma mavisi pelerin.", cost: 32, reqWorld: 3 },
    { id: "cape_purple", category: "cape", value: "#b537f2", icon: "⚡", title: "Mor Fırtına Pelerin", desc: "Karanlık enerji moru pelerin.", cost: 45, reqWorld: 6 },
    { id: "cape_orange", category: "cape", value: "#ff5400", icon: "🌋", title: "Volkanik Turuncu Pelerin", desc: "Kızgın lav turuncusu pelerin.", cost: 60, reqWorld: 6 },
    { id: "cape_crimson", category: "cape", value: "#ef233c", icon: "🩸", title: "Kan Kırmızısı Pelerin", desc: "Asil şövalye kırmızısı pelerin.", cost: 78, reqWorld: 10 },
    { id: "cape_white", category: "cape", value: "#ffffff", icon: "🕊", title: "Saf Beyaz Işık Pelerini", desc: "Karanlıkta parlayan bembeyaz pelerin.", cost: 95, reqWorld: 10 },
    { id: "cape_toxic", category: "cape", value: "#aacc00", icon: "☣️", title: "Neon Asit Pelerini", desc: "Parlak fıstık yeşili siber pelerin.", cost: 118, reqWorld: 12 },
    { id: "cape_rainbow", category: "cape", value: "rainbow", icon: "🌈", title: "Gökkuşağı Tayf Pelerini", desc: "Dalgalandıkça renk değiştiren efsanevi RGB pelerin!", cost: 155, reqWorld: 15 },
    { id: "helmet_vip_quantum_crown", category: "helmet", value: "vip_quantum_crown", icon: "👑", title: "VIP Kuantum İmparator Tacı", desc: "VIP Pass'e özel yüzen 3 sivri uçlu holografik altın-turkuaz taç.", cost: 0, vipOnly: true },
    { id: "helmet_vip_dragon_helm", category: "helmet", value: "vip_dragon_helm", icon: "🐉", title: "VIP Ejder Lordu Boynuzu", desc: "VIP Pass'e özel mor-altın kıvrımlı zümrüt mücevherli ejder miğferi.", cost: 0, vipOnly: true },
    { id: "gear_vip_phoenix_wings", category: "backGear", value: "vip_phoenix_wings", icon: "🔥", title: "VIP Anka Alev Kanatları", desc: "VIP Pass'e özel köz alevli siber anka kanatları (Süzülüş + Zıplama).", cost: 0, vipOnly: true },
    { id: "gear_vip_excalibur", category: "backGear", value: "vip_excalibur", icon: "🗡️", title: "VIP Kozmik Excalibur", desc: "VIP Pass'e özel ışık saçan altın kabzalı efsanevi Excalibur kılıcı.", cost: 0, vipOnly: true },
    { id: "skin_vip_obsidian_gold", category: "skin", value: "vip_obsidian_gold", icon: "✨", title: "VIP Obsidyen Altın Zırh", desc: "VIP Pass'e özel derin obsidyen siyahı ve 24 ayar altın zırh kaplaması.", cost: 0, vipOnly: true },
    { id: "skin_vip_nebula_prism", category: "skin", value: "vip_nebula_prism", icon: "🌌", title: "VIP Nebula Prizma Zırh", desc: "VIP Pass'e özel yıldız moru ve kozmik turkuaz kuantum zırh.", cost: 0, vipOnly: true },
    { id: "visor_vip_phoenix_eyes", category: "visor", value: "vip_phoenix_eyes", icon: "🔥", title: "VIP Anka Alev Gözleri", desc: "VIP Pass'e özel arkasından alev izi saçan parlayan anka gözleri.", cost: 0, vipOnly: true },
    { id: "visor_vip_quantum_hud", category: "visor", value: "vip_quantum_hud", icon: "💠", title: "VIP Kuantum Tarayıcı Vizör", desc: "VIP Pass'e özel altın nişangahlı holografik turkuaz vizör.", cost: 0, vipOnly: true },
    { id: "aura_vip_goldstars", category: "aura", value: "vip_goldstars", icon: "👑", title: "VIP Altın İmparator Aurası", desc: "Yörünge yıldızlı ve altın-turkuaz kuantum halkalı prestij aurası.", cost: 0, vipOnly: true },
    { id: "aura_vip_solar_flare", category: "aura", value: "vip_solar_flare", icon: "☀️", title: "VIP Güneş Patlaması Aurası", desc: "VIP Pass'e özel dönen güneş halkaları ve yükselen ateş kıvılcımları.", cost: 0, vipOnly: true },
    { id: "cape_vip_imperial", category: "cape", value: "vip_imperial", icon: "🟣", title: "VIP İmparatorluk Pelerini", desc: "Altın kenarlı asil mor kuantum pelerin ve maksimum hava hakimiyeti!", cost: 0, vipOnly: true },
    { id: "cape_vip_phoenix_flame", category: "cape", value: "vip_phoenix_flame", icon: "🔥", title: "VIP Anka Alev Pelerini", desc: "VIP Pass'e özel kor köz kıvılcımlı kızıl-turuncu efsanevi pelerin!", cost: 0, vipOnly: true }
];

// 30 Distinct Profile Pictures (Portraits) with Custom Gradient Frames
const PROFILE_AVATARS = [
    { id: "av_1", icon: "⚔️", title: "Gölge Ninja", bg: "linear-gradient(135deg, #091e3a, #0077b6)", border: "#00f2fe" },
    { id: "av_2", icon: "⚔️", title: "Siber Şövalye", bg: "linear-gradient(135deg, #1b1f3b, #3a0ca3)", border: "#4cc9f0" },
    { id: "av_3", icon: "👹", title: "Kızıl Samuray", bg: "linear-gradient(135deg, #2b0918, #9b0047)", border: "#ff2a85" },
    { id: "av_4", icon: "🐺", title: "Alfa Siber Kurt", bg: "linear-gradient(135deg, #0f172a, #334155)", border: "#38bdf8" },
    { id: "av_5", icon: "👑", title: "Altın İmparator", bg: "linear-gradient(135deg, #291d06, #92400e)", border: "#ffd166" },
    { id: "av_6", icon: "🐲", title: "Zümrüt Ejderha", bg: "linear-gradient(135deg, #062922, #047857)", border: "#06d6a0" },
    { id: "av_7", icon: "🧙", title: "Boşluk Büyücüsü", bg: "linear-gradient(135deg, #190a28, #5a189a)", border: "#c77dff" },
    { id: "av_8", icon: "💀", title: "Hayalet Kurukafa", bg: "linear-gradient(135deg, #111827, #374151)", border: "#f8f9fa" },
    { id: "av_9", icon: "🤖", title: "Mecha Komutan", bg: "linear-gradient(135deg, #0c192c, #0284c7)", border: "#00f2fe" },
    { id: "av_10", icon: "🔥", title: "Cehennem Şövalyesi", bg: "linear-gradient(135deg, #2b0f06, #c2410c)", border: "#ff6d00" },
    { id: "av_11", icon: "❄️", title: "Buzul Muhafızı", bg: "linear-gradient(135deg, #082f49, #0369a1)", border: "#90e0ef" },
    { id: "av_12", icon: "⚡", title: "Yıldırım Lordu", bg: "linear-gradient(135deg, #1e1b4b, #4338ca)", border: "#ffd166" },
    { id: "av_13", icon: "🦅", title: "Fırtına Kartalı", bg: "linear-gradient(135deg, #172554, #1d4ed8)", border: "#60a5fa" },
    { id: "av_14", icon: "🦁", title: "Aslan Yürek", bg: "linear-gradient(135deg, #3b1806, #b45309)", border: "#f59e0b" },
    { id: "av_15", icon: "🐯", title: "Beyaz Kaplan", bg: "linear-gradient(135deg, #1e293b, #475569)", border: "#e2e8f0" },
    { id: "av_16", icon: "🦊", title: "Gece Tilkisi", bg: "linear-gradient(135deg, #31102f, #be185d)", border: "#f472b6" },
    { id: "av_17", icon: "🕷", title: "Siber Örümcek", bg: "linear-gradient(135deg, #1a062b, #6b21a8)", border: "#e879f9" },
    { id: "av_18", icon: "🦂", title: "Neon Akrep", bg: "linear-gradient(135deg, #042f2e, #0f766e)", border: "#2dd4bf" },
    { id: "av_19", icon: "🦇", title: "Gece Avcısı", bg: "linear-gradient(135deg, #090d16, #311042)", border: "#b537f2" },
    { id: "av_20", icon: "🦈", title: "Derinlik Köpekbalığı", bg: "linear-gradient(135deg, #041e42, #00509d)", border: "#00b4d8" },
    { id: "av_21", icon: "🦉", title: "Mistik Baykuş", bg: "linear-gradient(135deg, #1f1638, #4c1d95)", border: "#a78bfa" },
    { id: "av_22", icon: "🐍", title: "Zehirli Kobra", bg: "linear-gradient(135deg, #142e15, #3f6212)", border: "#aacc00" },
    { id: "av_23", icon: "🦄", title: "Kozmik Efsane", bg: "linear-gradient(135deg, #2e1065, #db2777)", border: "#f472b6" },
    { id: "av_24", icon: "👨‍🚀", title: "Galaksi Gezgini", bg: "linear-gradient(135deg, #030712, #1e3a8a)", border: "#38bdf8" },
    { id: "av_25", icon: "🧛", title: "Karanlık Kont", bg: "linear-gradient(135deg, #2a040d, #881337)", border: "#fb7185" },
    { id: "av_26", icon: "🧞", title: "Aether Ruhu", bg: "linear-gradient(135deg, #083344, #0891b2)", border: "#22d3ee" },
    { id: "av_27", icon: "🏴‍☠️", title: "Uzay Korsanı", bg: "linear-gradient(135deg, #18181b, #3f3f46)", border: "#facc15" },
    { id: "av_28", icon: "🛡️", title: "Titan Muhafızı", bg: "linear-gradient(135deg, #172554, #0f766e)", border: "#06d6a0" },
    { id: "av_29", icon: "💎", title: "Antik Kristal Kralı", bg: "linear-gradient(135deg, #022c22, #059669)", border: "#34d399" },
    { id: "av_30", icon: "🌈", title: "RGB Efsanesi", bg: "linear-gradient(135deg, #ff2a85, #7209b7, #00f2fe)", border: "#ffd166" }
];

const LANGUAGES = [
    { code: "ru", badge: "RU", icon: "👅 🇷🇺", native: "Русский", trName: "Rusça" },
    { code: "tr", badge: "TR", icon: "👅 🇹🇷", native: "Türkçe", trName: "Türkçe" },
    { code: "en", badge: "EN", icon: "👅 🇬🇧", native: "English", trName: "İngilizce" },
    { code: "it", badge: "IT", icon: "👅 🇮🇹", native: "Italiano", trName: "İtalyanca" },
    { code: "es", badge: "ES", icon: "👅 🇪🇸", native: "Español", trName: "İspanyolca" },
    { code: "fr", badge: "FR", icon: "👅 🇫🇷", native: "Français", trName: "Fransızca" },
    { code: "ko", badge: "KO", icon: "👅 🇰🇷", native: "한국어", trName: "Korece" },
    { code: "zh", badge: "ZH", icon: "👅 🇨🇳", native: "中文", trName: "Çince" },
    { code: "ja", badge: "JA", icon: "👅 🇯🇵", native: "日本語", trName: "Japonca" }
];

const LANG_DICT = {
    tr: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 BÖLÜM • 10 DÜNYA TAM SÜRÜM",
        profileTag: "OYUNCU PROFİLİ",
        hudProfileTag: "PROFİL",
        emeraldLabel: "Antik Zümrüt:",
        hudEmeraldLabel: "Zümrüt:",
        coinLabel: "Kristal:",
        heartsText: "♥ ♥ ♥ 3 CAN",
        scoreLabel: "Skor:",
        trollBadge: "TROL",
        fpsLabel: "⚡ Kare Hızı (FPS Motoru)",
        fpsText: "120 FPS ULTRA AKICI",
        btnOpenCustomize: "🎨 KARAKTERİ KİŞİSELLEŞTİR",
        btnHudCustomize: "🎨 Kişiselleştir",
        btnOpenShop: "🛒 GÜÇLENDİRME MAĞAZASI",
        btnPlayLevel: "BÖLÜME BAŞLA ▶",
        btnCustomizeMain: "🎨 KARAKTERİ KİŞİSELLEŞTİR (❖)",
        btnUnlockAll: "🔓 100 Bölümün Tümünü + 50❖ Zümrüt Aç (Test)",
        controlsHint: "<strong>Kontroller:</strong> A/D veya Ok Tuşları (Koş) • W/Boşluk (Çift Zıplama & Duvar Zıplaması) • X/F/Shift (Ateş Topu / Atılma)",
        previewFeatures: "<span>🚀 Sıçrama Trambolinleri & 💨 Hava Akımları</span><span>⚡ Zamanlamalı Lazer Kapıları</span><span>🧊 Buz & ⏩ Hız Konveyörleri</span><span>👑 20 Efsanevi Boss Savaşı</span>",
        custTitle: "🎨 KARAKTER KİŞİSELLEŞTİRME STÜDYOSU",
        custSub: "Bölümlerde topladığın <strong>Antik Zümrütleri (❖)</strong> kullanarak şövalyeni dilediğin gibi tasarla!",
        custPreview: "CANLI KARAKTER ÖNİZLEME",
        btnCloseCustomize: "KAYDET VE HARİTAYA DÖN ✓",
        shopTitle: "🛒 GÜÇLENDİRME CEPHANELİĞİ (KRİSTAL MAĞAZASI)",
        shopSub: "Bölümlerde topladığın mavi kristallerle (◆) kalıcı zırh, kalkan ve ateş topu güçlendirmeleri aç!",
        btnCloseShop: "HARİTAYA DÖN ✓",
        settingsTitle: "⚙️ OYUN AYARLARI",
        settingsSub: "Ses efektlerini, müziği ve oyun sıfırlama seçeneklerini buradan yönetebilirsin.",
        sfxLabel: "🔊 Ses Efektleri (SFX)",
        musicLabel: "🎵 Arka Plan Müziği",
        onText: "AÇIK",
        offText: "KAPALI",
        btnRestartLevel: "🔄 Aktif Bölümü Sıfırla (Baştan Başla)",
        btnResetAll: "⚠️ Tüm Oyun İlerlemesini Sıfırla (Reset)",
        btnCloseSettings: "AYARLARI KAYDET VE DÖN ✓",
        langModalTitle: "👅 DİL SEÇİMİ / LANGUAGE",
        langModalSub: "Oyun dilini aşağıdan seçebilirsin (9 Dil):",
        btnCloseLang: "DİLİ KAYDET VE ÇIK ✓",
        profileNameLabel: "✏️ KARAKTER İSMİ (İSTEDİĞİN GİBİ YAZ)",
        profileAttrTitle: "⚔️ KARAKTER ÖZELLİKLERİ VE DONANIM",
        profilePickerTitle: "🖼️ PROFİL FOTOĞRAFI SEÇ (30 AYRI PROFİL RESMİ)",
        btnCloseProfile: "PROFİLİ KAYDET VE ÇIK ✕",
        trollModalPill: "🤬 ÖZEL SİNİR KRİZİ MODU • 50 BÖLÜM",
        trollModalTitle: "😡 TROL MODU (50 TUZAKLI BÖLÜM)",
        trollModalSub: "Dikkat! Her nesne değil ama <strong>belirli olanlar</strong> tuzaklıdır: Belirli zeminler bir anda çöker (<strong>-3 ♥</strong>), belirli <strong>[?]</strong> kutularından <strong>Uranyum Bombası (☢️ -3 ♥)</strong> yağar, belirli <strong>Antik Zümrütler (❖)</strong> ise seni <strong>en başa ışınlar!</strong>",
        btnPlayTroll: "😡 TROL BÖLÜMÜNE BAŞLA ▶",
        btnUnlockAllTroll: "🔓 50 Trol Bölümünün Tümünü Aç",
        btnCloseTroll: "NORMAL HARİTAYA DÖN ✕",
        pauseTitle: "OYUN DURAKLATILDI",
        pauseSub: "Karanlık mağaralar seni bekliyor...",
        gameOverTitle: "KARANLIĞA YENİLDİN!",
        gameOverSub: "Mağazadan güçlendirme alabilir veya tekrar deneyebilirsin!",
        victoryTitle: "✨ BÖLÜM TAMAMLANDI!",
        finalVictoryTitle: "👑 NEON UÇURUMU TAMAMEN FETHEDİLDİ!",
        btnResume: "DEVAM ET",
        btnNextLevel: "SONRAKİ BÖLÜM ▶",
        btnRestart: "BÖLÜMÜ BAŞTAN BAŞLAT ↻",
        btnToMap: "BÖLÜMDEN ÇIK VE HARİTAYA DÖN 🗺",
        shadowMode: "Gölge Modu",
        checkpointActive: "🚩 Kayıt Noktası Aktif",
        lowGravityText: "🌌 DÜŞÜK YERÇEKİMİ ALANI",
        hitNowText: "🎯 ŞİMDİ VUR!",
        bossShieldText: "🛡 KALKAN AKTİF",
        bossVulnText: "🎯 KALKAN KAPANDI! ŞİMDİ VUR!",
        signHint: "A/D: Koş • W/Boşluk: Çift Zıpla & Duvardan Tırman • X/F: Ateş Topu • ❖ Zümrütleri Topla!",
        trollSignHint: "Dikkat: Belirli Zeminler Çöker (-3♥), Belirli [?] Uranyum Yağdırır (-3♥), Belirli ❖ Başa Işınlar!",
        levelWord: "Bölüm",
        worldWord: "DÜNYA",
        worldRegions: [
            "BÖLGE 1: KRİSTAL MAĞARALAR",
            "BÖLGE 2: SİBER MAGMA",
            "BÖLGE 3: KUANTUM BOŞLUK",
            "BÖLGE 4: KOZMİK HİÇLİK",
            "BÖLGE 5: BUZUL FIRTINASI",
            "BÖLGE 6: BİYO-LABORATUVAR",
            "BÖLGE 7: GÖKYÜZÜ TERSANESİ",
            "BÖLGE 8: ANTİK TAPINAK",
            "BÖLGE 9: KARANLIK MADDE",
            "BÖLGE 10: İMPARATORLUK TAHTI"
        ],
        levelDescTemplate: "Zümrütleri (❖) topla, trambolin (🚀), rüzgar (💨) ve lazer kapılarını (⚡) aşarak portala (🌀) ulaş!",
        bossDescTemplate: "Boss Savaşı! Şok dalgalarından kaç, kalkanı kapandığında kafasına zıpla veya ateş topu at!",
        trollDescTemplate: "Trol Tuzağı! Belirli zeminler çöker (-3♥), belirli [?] kutuları Uranyum yağdırır (-3♥) ve belirli ❖ en başa ışınlar!",
        levelShortNames: [
            "Kristal Mağara", "Sarkıt Geçidi", "Kristal Dev ☠", "Testere Koridoru", "Solucan Deliği",
            "Zindan Celladı ☠", "Sıfır Yerçekimi", "Çöken Uçurum", "Karanlık Kule", "İmparator ☠",
            "Lav Vadisi", "Kızıl Köprü", "Ateş Bacası", "Plazma Hattı", "Magma Titanı ☠",
            "Obsidyen Mağara", "Manyetik Alan", "Kızıl Labirent", "Cehennem Geçidi", "Kızıl Lord ☠",
            "Siber Sektör", "Zaman Kırığı", "Lazer Kulesi", "Nöbetçi Üssü", "Hiper-Meka ☠",
            "Yıldız Tozu", "Karanlık Maden", "Siber Fırtına", "Kuantum Çekirdek", "Hiperiyon ☠",
            "Hiçlik Kapısı", "Kabus Köprüsü", "Gölge Kalesi", "Kaos Portalları", "Kaos Ejderi ☠",
            "Sonsuzluk Yolu", "Elit Muhafızlar", "Kıyamet Kulesi", "Taht Koridoru", "Tanrı-İmparator ☠",
            "Buzul Vadisi", "Rüzgar Kanyonu", "Lazer Buzulu", "Kristal Çığ", "Buzul Kralı ☠",
            "Donmuş Tersane", "Tipi Koridoru", "Ayna Uçurum", "Kutup Kulesi", "Kutup Titanı ☠",
            "Biyo-Sektör", "Plazma Sera", "Lazer Reaktör", "Genetik Köprü", "Biyo-Mutant ☠",
            "Rüzgar Türbini", "Siber Asansör", "Kuantum Deney", "Karanlık Reaktör", "Omega Sürü ☠",
            "Bulut Limanı", "Stratosfer", "Gök Lazerleri", "Buz Bulutları", "Fırtına Amirali ☠",
            "Turbo Pist", "İkiz Kuleler", "Hava İskelesi", "Yörünge Halkası", "Gök İmparatoru ☠",
            "Sfenks Geçidi", "Rüzgar Obeliski", "Güneş Lazerleri", "Buzul Piramit", "Firavun Muhafızı ☠",
            "Altın Koridor", "Gökyüzü Tapınağı", "Labirent Mahzen", "Yıldız Sunağı", "Antik Yıkıcı ☠",
            "Nebula Sıçrayışı", "Kuasar Akımı", "Pulsar Kafesi", "Komet Buzulu", "Nebula Celladı ☠",
            "Işık Hızı", "Nötron Kulesi", "Solucan Ağı", "Olay Ufku", "Karadelik Lordu ☠",
            "Taht Girişi", "İmparatorluk Akımı", "Kraliyet Lazeri", "Elmas Köprü", "Taht Muhafızı ☠",
            "Kızıl Koridor", "Gökyüzü Sarayı", "Son Labirent", "Kıyamet Eşiği", "Evren Hükümdarı 👑"
        ],
        trollShortNames: [
            "Sahte Başlangıç", "Uranyum Sürprizi", "Zümrüt Serabı", "Çöken Köprü", "Trol Dev ☠",
            "Radyoaktif Mağara", "Başa Sar!", "Görünmez Çukur", "Üçlü İhanet", "Nükleer Cellat ☠",
            "Sinir Krizi", "Atom Yağmuru", "Sabır Testi", "Son Şaka", "Trol İmparator 👑"
        ],
        tabs: ["👑 Miğfer (14)", "⚔️ Silah & Kanat (14)", "🛡 Zırh (14)", "👁 Göz & Vizör (12)", "✨ Aura & Efekt (12)", "🧣 Pelerin (12)", "⚡ Güçlendirme (11)"]
    },
    ru: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 УРОВНЕЙ • 10 МИРОВ",
        profileTag: "ПРОФИЛЬ ИГРОКА",
        hudProfileTag: "ПРОФИЛЬ",
        emeraldLabel: "Древний Изумруд:",
        hudEmeraldLabel: "Изумруд:",
        coinLabel: "Кристалл:",
        heartsText: "♥ ♥ ♥ 3 ЖИЗНИ",
        scoreLabel: "Счёт:",
        trollBadge: "ТРОЛЛЬ",
        fpsLabel: "⚡ Частота Кадров (FPS)",
        fpsText: "120 FPS УЛЬТРА",
        btnOpenCustomize: "🎨 КАСТОМИЗАЦИЯ ГЕРОЯ",
        btnHudCustomize: "🎨 Герой",
        btnOpenShop: "🛒 МАГАЗИН УЛУЧШЕНИЙ",
        btnPlayLevel: "НАЧАТЬ УРОВЕНЬ ▶",
        btnCustomizeMain: "🎨 КАСТОМИЗАЦИЯ ГЕРОЯ (❖)",
        btnUnlockAll: "🔓 Открыть Все 100 Уровней + 50❖ (Тест)",
        controlsHint: "<strong>Управление:</strong> A/D или Стрелки (Бег) • W/Пробел (Двойной прыжок и от стен) • X/F/Shift (Огненный шар / Рывок)",
        previewFeatures: "<span>❖ Собирай Изумруды -> Прокачай Героя!</span><span>🚩 Чекпоинты</span><span>⚙ Пилы и Сталактиты</span><span>👑 Битвы с Боссами</span>",
        custTitle: "🎨 СТУДИЯ КАСТОМИЗАЦИИ ПЕРСОНАЖА",
        custSub: "Используй <strong>Древние Изумруды (❖)</strong>, чтобы создать уникального рыцаря!",
        custPreview: "ПРЕДПРОСМОТР ПЕРСОНАЖА",
        btnCloseCustomize: "СОХРАНИТЬ И НА КАРТУ ✓",
        shopTitle: "🛒 ОРУЖЕЙНАЯ УЛУЧШЕНИЙ (МАГАЗИН КРИСТАЛЛОВ)",
        shopSub: "Открывай броню, щиты и огненные шары за синие кристаллы (◆)!",
        btnCloseShop: "ВЕРНУТЬСЯ НА КАРТУ ✓",
        settingsTitle: "⚙️ НАСТРОЙКИ ИГРЫ",
        settingsSub: "Управляй звуковыми эффектами, музыкой и сбросом прогресса.",
        sfxLabel: "🔊 Звуковые эффекты (SFX)",
        musicLabel: "🎵 Фоновая музыка",
        onText: "ВКЛ",
        offText: "ВЫКЛ",
        btnRestartLevel: "🔄 Перезапустить уровень",
        btnResetAll: "⚠️ Сбросить весь прогресс",
        btnCloseSettings: "СОХРАНИТЬ И ВЫЙТИ ✓",
        langModalTitle: "👅 ВЫБОР ЯЗЫКА / LANGUAGE",
        langModalSub: "Выберите язык игры ниже (9 языков):",
        btnCloseLang: "СОХРАНИТЬ ЯЗЫК ✓",
        profileNameLabel: "✏️ ИМЯ ПЕРСОНАЖА (ВВЕДИТЕ ЛЮБОЕ)",
        profileAttrTitle: "⚔️ ХАРАКТЕРИСТИКИ И СНАРЯЖЕНИЕ",
        profilePickerTitle: "🖼️ ВЫБЕРИТЕ АВАТАР ПРОФИЛЯ (30 КАРТИНОК)",
        btnCloseProfile: "СОХРАНИТЬ И ВЫЙТИ ✕",
        trollModalPill: "🤬 РЕЖИМ ЯРОСТИ • 50 УРОВНЕЙ",
        trollModalTitle: "😡 ТРОЛЛЬ-РЕЖИМ (50 УРОВНЕЙ С ЛОВУШКАМИ)",
        trollModalSub: "Осторожно! Определенные полы обрушиваются (<strong>-3 ♥</strong>), из некоторых блоков <strong>[?]</strong> падают <strong>Урановые Бомбы (☢️ -3 ♥)</strong>, а ложные <strong>Изумруды (❖)</strong> телепортируют в самое начало!",
        btnPlayTroll: "😡 НАЧАТЬ ТРОЛЛЬ-УРОВЕНЬ ▶",
        btnUnlockAllTroll: "🔓 Открыть Все 50 Тролль-Уровней",
        btnCloseTroll: "ВЕРНУТЬСЯ НА КАРТУ ✕",
        pauseTitle: "ИГРА НА ПАУЗЕ",
        pauseSub: "Темные пещеры ждут тебя...",
        gameOverTitle: "ТЬМА ПОГЛОТИЛА ТЕБЯ!",
        gameOverSub: "Купи улучшения в магазине или попробуй снова!",
        victoryTitle: "✨ УРОВЕНЬ ПРОЙДЕН!",
        finalVictoryTitle: "👑 НЕОНОВАЯ БЕЗДНА ПОКОРЕНА!",
        btnResume: "ПРОДОЛЖИТЬ",
        btnNextLevel: "СЛЕДУЮЩИЙ УРОВЕНЬ ▶",
        btnRestart: "НАЧАТЬ ЗАНОВО ↻",
        btnToMap: "ВЫЙТИ ИЗ УРОВНЯ НА КАРТУ 🗺",
        shadowMode: "Режим Тени",
        checkpointActive: "🚩 Чекпоинт Активен",
        lowGravityText: "🌌 ЗОНА НИЗКОЙ ГРАВИТАЦИИ",
        hitNowText: "🎯 БЕЙ СЕЙЧАС!",
        bossShieldText: "🛡 ЩИТ АКТИВЕН",
        bossVulnText: "🎯 ЩИТ УПАЛ! АТАКУЙ!",
        signHint: "A/D: Бег • W/Пробел: Двойной прыжок и от стен • X/F: Огненный шар / Рывок • ❖ Собирай Изумруды!",
        trollSignHint: "Внимание: Ложные полы падают (-3♥), Ложные [?] сбрасывают Уран (-3♥), Ложные ❖ возвращают на старт!",
        levelWord: "Уровень",
        worldWord: "МИР",
        worldRegions: ["ЗОНА 1: КРИСТАЛЬНЫЕ ПЕЩЕРЫ", "ЗОНА 2: КИБЕР-МАГМА", "ЗОНА 3: КВАНТОВАЯ ПУСТОТА", "ЗОНА 4: КОСМИЧЕСКАЯ БЕЗДНА"],
        levelDescTemplate: "Собирай Древние Изумруды (❖), обходи ловушки и доберись до портала (🌀)!",
        bossDescTemplate: "Битва с Боссом! Уклоняйся от ударных волн и атакуй босса, когда его щит отключится!",
        trollDescTemplate: "Тролль-ловушки! Некоторые полы падают (-3♥), блоки [?] сбрасывают уран (-3♥), а ложные ❖ телепортируют в начало!",
        levelShortNames: [
            "Кристалл-Пещера", "Сталактиты", "Кристалл-Титан ☠", "Коридор Пил", "Червоточина",
            "Палач Темницы ☠", "Невесомость", "Обвал Бездны", "Темная Башня", "Император ☠",
            "Долина Лавы", "Алый Мост", "Огненная Шахта", "Плазма-Линия", "Титан Магмы ☠",
            "Обсидиан", "Магнит-Поле", "Алый Лабиринт", "Адский Проход", "Алый Лорд ☠",
            "Кибер-Сектор", "Разлом Времени", "Лазер-Башня", "База Стражей", "Гипер-Меха ☠",
            "Звездная Пыль", "Темная Шахта", "Кибер-Шторм", "Квант-Ядро", "Гиперион ☠",
            "Врата Пустоты", "Мост Кошмаров", "Цитадель Тени", "Порталы Хаоса", "Дракон Хаоса ☠",
            "Путь Вечности", "Элитный Полк", "Башня Рока", "Тронный Зал", "Бог-Император 👑"
        ],
        trollShortNames: [
            "Ложный Старт", "Урановый Сюрприз", "Мираж Изумруда", "Хрупкий Мост", "Тролль-Титан ☠",
            "Радио-Пещера", "Назад на Старт!", "Невидимая Яма", "Тройной Обман", "Ядерный Палач ☠",
            "Нервный Срыв", "Атомный Дождь", "Тест Терпения", "Последняя Шутка", "Тролль-Император 👑"
        ],
        tabs: ["👑 Шлем (14)", "⚔️ Оружие и Крылья (14)", "🛡 Броня (14)", "👁 Визор (12)", "✨ Аура (12)", "🧣 Плащ (12)", "⚡ Улучшения (11)"]
    },
    en: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 LEVELS • 10 WORLDS FULL CAMPAIGN",
        profileTag: "PLAYER PROFILE",
        hudProfileTag: "PROFILE",
        emeraldLabel: "Ancient Emerald:",
        hudEmeraldLabel: "Emerald:",
        coinLabel: "Crystal:",
        heartsText: "♥ ♥ ♥ 3 LIVES",
        scoreLabel: "Score:",
        trollBadge: "TROLL",
        fpsLabel: "⚡ Frame Rate (FPS Engine)",
        fpsText: "120 FPS ULTRA SMOOTH",
        btnOpenCustomize: "🎨 CUSTOMIZE HERO",
        btnHudCustomize: "🎨 Customize",
        btnOpenShop: "🛒 UPGRADE SHOP",
        btnPlayLevel: "START LEVEL ▶",
        btnCustomizeMain: "🎨 CUSTOMIZE HERO (❖)",
        btnUnlockAll: "🔓 Unlock All 100 Levels + 50❖ (Test)",
        controlsHint: "<strong>Controls:</strong> A/D or Arrows (Run) • W/Space (Double Jump & Wall Jump) • X/F/Shift (Fireball / Dash)",
        previewFeatures: "<span>❖ Collect Ancient Emeralds -> Customize Hero!</span><span>🚩 Checkpoint System</span><span>⚙ Saws & Stalactites</span><span>👑 Boss Battles</span>",
        custTitle: "🎨 CHARACTER CUSTOMIZATION STUDIO",
        custSub: "Use <strong>Ancient Emeralds (❖)</strong> collected in levels to design your cyber knight!",
        custPreview: "LIVE CHARACTER PREVIEW",
        btnCloseCustomize: "SAVE & RETURN TO MAP ✓",
        shopTitle: "🛒 UPGRADE ARMORY (CRYSTAL SHOP)",
        shopSub: "Spend blue crystals (◆) to unlock permanent armor, shields, and plasma fire!",
        btnCloseShop: "RETURN TO MAP ✓",
        settingsTitle: "⚙️ GAME SETTINGS",
        settingsSub: "Manage sound effects, background music, and game reset options here.",
        sfxLabel: "🔊 Sound Effects (SFX)",
        musicLabel: "🎵 Background Music",
        onText: "ON",
        offText: "OFF",
        btnRestartLevel: "🔄 Restart Active Level",
        btnResetAll: "⚠️ Reset All Game Progress",
        btnCloseSettings: "SAVE SETTINGS & RETURN ✓",
        langModalTitle: "👅 LANGUAGE SELECTION",
        langModalSub: "Select your game language below (9 Languages):",
        btnCloseLang: "SAVE LANGUAGE & CLOSE ✓",
        profileNameLabel: "✏️ CHARACTER NAME (TYPE ANYTHING)",
        profileAttrTitle: "⚔️ CHARACTER ATTRIBUTES & GEAR",
        profilePickerTitle: "🖼️ CHOOSE PROFILE PICTURE (30 AVATARS)",
        btnCloseProfile: "SAVE PROFILE & EXIT ✕",
        trollModalPill: "🤬 SPECIAL RAGE MODE • 50 LEVELS",
        trollModalTitle: "😡 TROLL MODE (50 BOOBY-TRAPPED LEVELS)",
        trollModalSub: "Warning! Specific floors suddenly collapse (<strong>-3 ♥</strong>), specific <strong>[?]</strong> boxes rain <strong>Uranium Bombs (☢️ -3 ♥)</strong>, and specific fake <strong>Ancient Emeralds (❖)</strong> teleport you back to the start!",
        btnPlayTroll: "😡 START TROLL LEVEL ▶",
        btnUnlockAllTroll: "🔓 Unlock All 50 Troll Levels",
        btnCloseTroll: "RETURN TO NORMAL MAP ✕",
        pauseTitle: "GAME PAUSED",
        pauseSub: "The dark caverns await...",
        gameOverTitle: "DEFEATED BY DARKNESS!",
        gameOverSub: "Grab upgrades in the shop or try the level again!",
        victoryTitle: "✨ LEVEL COMPLETED!",
        finalVictoryTitle: "👑 NEON ABYSS CONQUERED!",
        btnResume: "RESUME GAME",
        btnNextLevel: "NEXT LEVEL ▶",
        btnRestart: "RESTART LEVEL ↻",
        btnToMap: "EXIT LEVEL & RETURN TO MAP 🗺",
        shadowMode: "Shadow Mode",
        checkpointActive: "🚩 Checkpoint Active",
        lowGravityText: "🌌 LOW GRAVITY ZONE",
        hitNowText: "🎯 HIT NOW!",
        bossShieldText: "🛡 SHIELD ACTIVE",
        bossVulnText: "🎯 SHIELD DOWN! STRIKE NOW!",
        signHint: "A/D: Run • W/Space: Double Jump & Wall Jump • X/F: Fireball / Dash • ❖ Collect Emeralds!",
        trollSignHint: "Warning: Specific Floors Collapse (-3♥), Specific [?] Drop Uranium (-3♥), Specific ❖ Teleport to Start!",
        levelWord: "Level",
        worldWord: "WORLD",
        worldRegions: ["ZONE 1: CRYSTAL CAVERNS", "ZONE 2: CYBER MAGMA", "ZONE 3: QUANTUM VOID", "ZONE 4: COSMIC ABYSS"],
        levelDescTemplate: "Collect Ancient Emeralds (❖), dodge deadly traps, and reach the exit portal (🌀)!",
        bossDescTemplate: "Boss Battle! Dodge shockwaves and strike the Boss when its energy shield drops!",
        trollDescTemplate: "Troll Alert! Specific floors collapse (-3♥), specific [?] boxes rain Uranium Bombs (-3♥), and fake ❖ teleport you to start!",
        levelShortNames: [
            "Crystal Cavern", "Stalactite Pass", "Crystal Giant ☠", "Saw Corridor", "Wormhole Maze",
            "Executioner ☠", "Zero Gravity", "Crumbling Abyss", "Dark Tower", "Dark Emperor ☠",
            "Lava Valley", "Crimson Bridge", "Fire Chimney", "Plasma Line", "Magma Titan ☠",
            "Obsidian Cave", "Magnetic Field", "Crimson Maze", "Inferno Pass", "Crimson Lord ☠",
            "Cyber Sector", "Time Rift", "Laser Tower", "Sentinel Base", "Hyper-Mecha ☠",
            "Stardust Abyss", "Dark Mine", "Cyber Storm", "Quantum Core", "Hyperion ☠",
            "Void Gate", "Nightmare Bridge", "Shadow Keep", "Chaos Portals", "Chaos Dragon ☠",
            "Eternity Path", "Elite Guard", "Doom Tower", "Throne Hall", "God-Emperor 👑"
        ],
        trollShortNames: [
            "Fake Start", "Uranium Surprise", "Emerald Mirage", "Trap Bridge", "Troll Giant ☠",
            "Radioactive Cave", "Back to Start!", "Hidden Pit", "Triple Betrayal", "Nuclear Boss ☠",
            "Rage Quit", "Atom Rain", "Patience Test", "Final Prank", "Troll Emperor 👑"
        ],
        tabs: ["👑 Helmet (14)", "⚔️ Weapon & Wings (14)", "🛡 Armor (14)", "👁 Visor (12)", "✨ Aura (12)", "🧣 Cape (12)", "⚡ Upgrades (11)"]
    },
    it: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 LIVELLI • 10 MONDI STAGIONE COMPLETA",
        profileTag: "PROFILO GIOCATORE",
        hudProfileTag: "PROFILO",
        emeraldLabel: "Smeraldo Antico:",
        hudEmeraldLabel: "Smeraldo:",
        coinLabel: "Cristallo:",
        heartsText: "♥ ♥ ♥ 3 VITE",
        scoreLabel: "Punteggio:",
        trollBadge: "TROLL",
        fpsLabel: "⚡ Frequenza Fotogrammi (FPS)",
        fpsText: "120 FPS ULTRA FLUIDO",
        btnOpenCustomize: "🎨 PERSONALIZZA EROE",
        btnHudCustomize: "🎨 Personalizza",
        btnOpenShop: "🛒 NEGOZIO POTENZIAMENTI",
        btnPlayLevel: "INIZIA LIVELLO ▶",
        btnCustomizeMain: "🎨 PERSONALIZZA EROE (❖)",
        btnUnlockAll: "🔓 Sblocca Tutti i Livelli + 50❖ (Test)",
        controlsHint: "<strong>Comandi:</strong> A/D o Frecce (Corri) • W/Spazio (Doppio Salto e Salto a Parete) • X/F/Shift (Palla di Fuoco / Scatto)",
        previewFeatures: "<span>❖ Raccogli Smeraldi -> Personalizza Eroe!</span><span>🚩 Sistema Checkpoint</span><span>⚙ Seghe e Stalattiti</span><span>👑 Battaglie Boss</span>",
        custTitle: "🎨 STUDIO DI PERSONALIZZAZIONE",
        custSub: "Usa gli <strong>Smeraldi Antichi (❖)</strong> raccolti nei livelli per creare il tuo cavaliere!",
        custPreview: "ANTEPRIMA PERSONAGGIO",
        btnCloseCustomize: "SALVA E TORNA ALLA MAPPA ✓",
        shopTitle: "🛒 ARMERIA POTENZIAMENTI (CRISTALLI)",
        shopSub: "Usa i cristalli blu (◆) per sbloccare armatura, scudi e palle di fuoco permanenti!",
        btnCloseShop: "TORNA ALLA MAPPA ✓",
        settingsTitle: "⚙️ IMPOSTAZIONI DI GIOCO",
        settingsSub: "Gestisci effetti sonori, musica di sottofondo e opzioni di ripristino.",
        sfxLabel: "🔊 Effetti Sonori (SFX)",
        musicLabel: "🎵 Musica di Sottofondo",
        onText: "ATTIVO",
        offText: "SPENTO",
        btnRestartLevel: "🔄 Riavvia Livello Attuale",
        btnResetAll: "⚠️ Ripristina Tutto il Progresso (Reset)",
        btnCloseSettings: "SALVA E TORNA ✓",
        langModalTitle: "👅 SELEZIONE LINGUA",
        langModalSub: "Seleziona la lingua del gioco (9 Lingue):",
        btnCloseLang: "SALVA LINGUA E CHIUDI ✓",
        profileNameLabel: "✏️ NOME DEL PERSONAGGIO (SCRIVI IL TUO NOME)",
        profileAttrTitle: "⚔️ CARATTERISTICHE ED EQUIPAGGIAMENTO",
        profilePickerTitle: "🖼️ SCEGLI FOTO PROFILO (30 IMMAGINI)",
        btnCloseProfile: "SALVA PROFILO ED ESCI ✕",
        trollModalPill: "🤬 MODALITÀ RABBIA SPECIALE • 50 LIVELLI",
        trollModalTitle: "😡 MODALITÀ TROLL (50 LIVELLI TRAPPOLA)",
        trollModalSub: "Attenzione! Alcuni pavimenti crollano (<strong>-3 ♥</strong>), alcuni blocchi <strong>[?]</strong> fanno piovere <strong>Bombe all'Uranio (☢️ -3 ♥)</strong> e falsi <strong>Smeraldi (❖)</strong> ti teletrasportano all'inizio!",
        btnPlayTroll: "😡 INIZIA LIVELLO TROLL ▶",
        btnUnlockAllTroll: "🔓 Sblocca Tutti i 50 Livelli Troll",
        btnCloseTroll: "TORNA ALLA MAPPA NORMALE ✕",
        pauseTitle: "GIOCO IN PAUSA",
        pauseSub: "Le grotte oscure ti aspettano...",
        gameOverTitle: "SCONFITTO DALL'OSCURITÀ!",
        gameOverSub: "Acquista potenziamenti nel negozio o riprova!",
        victoryTitle: "✨ LIVELLO COMPLETATO!",
        finalVictoryTitle: "👑 ABISSO NEON CONQUISTATO!",
        btnResume: "RIPRENDI",
        btnNextLevel: "LIVELLO SUCCESSIVO ▶",
        btnRestart: "RIAVVIA LIVELLO ↻",
        btnToMap: "ESCI DAL LIVELLO E TORNA ALLA MAPPA 🗺",
        shadowMode: "Modalità Ombra",
        checkpointActive: "🚩 Checkpoint Attivo",
        lowGravityText: "🌌 ZONA A BASSA GRAVITÀ",
        hitNowText: "🎯 COLPISCI ORA!",
        bossShieldText: "🛡 SCUDO ATTIVO",
        bossVulnText: "🎯 SCUDO GIÙ! COLPISCI ORA!",
        signHint: "A/D: Corri • W/Spazio: Doppio Salto e Parete • X/F: Fuoco / Scatto • ❖ Raccogli Smeraldi!",
        trollSignHint: "Attenzione: Pavimenti Trappola (-3♥), Blocchi [?] Uranio (-3♥), Falsi ❖ Teletrasporto all'Inizio!",
        levelWord: "Livello",
        worldWord: "MONDO",
        worldRegions: ["ZONA 1: GROTTE DI CRISTALLO", "ZONA 2: CYBER MAGMA", "ZONA 3: VUOTO QUANTICO", "ZONA 4: ABISSO COSMICO"],
        levelDescTemplate: "Raccogli gli Smeraldi Antichi (❖), supera le trappole e raggiungi il portale (🌀)!",
        bossDescTemplate: "Battaglia Boss! Schiva le onde d'urto e colpisci il Boss quando lo scudo si disattiva!",
        trollDescTemplate: "Allarme Troll! Alcuni pavimenti crollano (-3♥), alcuni blocchi [?] lanciano Uranio (-3♥) e falsi ❖ riportano all'inizio!",
        levelShortNames: [
            "Grotta Cristallo", "Passo Stalattiti", "Gigante Cristallo ☠", "Corridoio Seghe", "Wormhole",
            "Boia Oscuro ☠", "Gravità Zero", "Abisso Crollante", "Torre Oscura", "Imperatore ☠",
            "Valle di Lava", "Ponte Cremisi", "Camino di Fuoco", "Linea Plasma", "Titano Magma ☠",
            "Grotta Ossidiana", "Campo Magnetico", "Labirinto Cremisi", "Passo Inferno", "Signore Cremisi ☠",
            "Settore Cyber", "Frattura Tempo", "Torre Laser", "Base Sentinelle", "Hyper-Mecha ☠",
            "Polvere Stelle", "Miniera Oscura", "Tempesta Cyber", "Nucleo Quantico", "Hyperion ☠",
            "Porta del Vuoto", "Ponte Incubo", "Rocca d'Ombra", "Portali del Caos", "Drago del Caos ☠",
            "Via Eternità", "Guardia d'Élite", "Torre Destino", "Sala del Trono", "Dio-Imperatore 👑"
        ],
        trollShortNames: [
            "Falso Inizio", "Sorpresa Uranio", "Miraggio Smeraldo", "Ponte Trappola", "Gigante Troll ☠",
            "Grotta Radio", "Torna all'Inizio!", "Fossa Invisibile", "Triplo Inganno", "Boia Nucleare ☠",
            "Crisi di Nervi", "Pioggia Atomica", "Test Pazienza", "Ultimo Scherzo", "Imperatore Troll 👑"
        ],
        tabs: ["👑 Elmo (14)", "⚔️ Armi e Ali (14)", "🛡 Armatura (14)", "👁 Visiera (12)", "✨ Aura (12)", "🧣 Mantello (12)", "⚡ Potenziamenti (11)"]
    },
    es: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 NIVELES • 10 MUNDOS TEMPORADA COMPLETA",
        profileTag: "PERFIL DE JUGADOR",
        hudProfileTag: "PERFIL",
        emeraldLabel: "Esmeralda Antigua:",
        hudEmeraldLabel: "Esmeralda:",
        coinLabel: "Cristal:",
        heartsText: "♥ ♥ ♥ 3 VIDAS",
        scoreLabel: "Puntos:",
        trollBadge: "TROL",
        fpsLabel: "⚡ Cuadros por Segundo (FPS)",
        fpsText: "120 FPS ULTRA FLUIDO",
        btnOpenCustomize: "🎨 PERSONALIZAR HÉROE",
        btnHudCustomize: "🎨 Personalizar",
        btnOpenShop: "🛒 TIENDA DE MEJORAS",
        btnPlayLevel: "INICIAR NIVEL ▶",
        btnCustomizeMain: "🎨 PERSONALIZAR HÉROE (❖)",
        btnUnlockAll: "🔓 Desbloquear Todo + 50❖ (Prueba)",
        controlsHint: "<strong>Controles:</strong> A/D o Flechas (Correr) • W/Espacio (Doble Salto y Salto en Pared) • X/F/Shift (Bola de Fuego / Impulso)",
        previewFeatures: "<span>❖ ¡Recoge Esmeraldas -> Personaliza tu Héroe!</span><span>🚩 Puntos de Control</span><span>⚙ Sierras y Estalactitas</span><span>👑 Batallas de Jefes</span>",
        custTitle: "🎨 ESTUDIO DE PERSONALIZACIÓN",
        custSub: "¡Usa las <strong>Esmeraldas Antiguas (❖)</strong> para diseñar a tu caballero cibernético!",
        custPreview: "VISTA PREVIA EN VIVO",
        btnCloseCustomize: "GUARDAR Y VOLVER AL MAPA ✓",
        shopTitle: "🛒 ARMERÍA DE MEJORAS (TIENDA DE CRISTALES)",
        shopSub: "¡Gasta cristales azules (◆) para desbloquear armadura, escudos y fuego de plasma!",
        btnCloseShop: "VOLVER AL MAPA ✓",
        settingsTitle: "⚙️ AJUSTES DEL JUEGO",
        settingsSub: "Administra los efectos de sonido, la música y el reinicio del juego.",
        sfxLabel: "🔊 Efectos de Sonido (SFX)",
        musicLabel: "🎵 Música de Fondo",
        onText: "ACTIVO",
        offText: "APAGADO",
        btnRestartLevel: "🔄 Reiniciar Nivel Actual",
        btnResetAll: "⚠️ Reiniciar Todo el Progreso (Reset)",
        btnCloseSettings: "GUARDAR Y VOLVER ✓",
        langModalTitle: "👅 SELECCIÓN DE IDIOMA",
        langModalSub: "Selecciona el idioma del juego (9 Idiomas):",
        btnCloseLang: "GUARDAR IDIOMA Y SALIR ✓",
        profileNameLabel: "✏️ NOMBRE DEL PERSONAJE (ESCRIBE COMO QUIERAS)",
        profileAttrTitle: "⚔️ CARACTERÍSTICAS Y EQUIPAMIENTO",
        profilePickerTitle: "🖼️ ELEGIR FOTO DE PERFIL (30 AVATARES)",
        btnCloseProfile: "GUARDAR PERFIL Y SALIR ✕",
        trollModalPill: "🤬 MODO FURIA ESPECIAL • 50 NIVELES",
        trollModalTitle: "😡 MODO TROL (50 NIVELES CON TRAMPAS)",
        trollModalSub: "¡Cuidado! Ciertos suelos se derrumban (<strong>-3 ♥</strong>), ciertos bloques <strong>[?]</strong> lanzan <strong>Bombas de Uranio (☢️ -3 ♥)</strong> y ciertas <strong>Esmeraldas (❖)</strong> falsas te teletransportan al inicio!",
        btnPlayTroll: "😡 INICIAR NIVEL TROL ▶",
        btnUnlockAllTroll: "🔓 Desbloquear los 50 Niveles Trol",
        btnCloseTroll: "VOLVER AL MAPA NORMAL ✕",
        pauseTitle: "JUEGO EN PAUSA",
        pauseSub: "Las cavernas oscuras te esperan...",
        gameOverTitle: "¡DERROTADO POR LA OSCURIDAD!",
        gameOverSub: "¡Compra mejoras en la tienda o inténtalo de nuevo!",
        victoryTitle: "✨ ¡NIVEL COMPLETADO!",
        finalVictoryTitle: "👑 ¡ABISMO NEÓN CONQUISTADO!",
        btnResume: "CONTINUAR",
        btnNextLevel: "SIGUIENTE NIVEL ▶",
        btnRestart: "REINICIAR NIVEL ↻",
        btnToMap: "SALIR DEL NIVEL Y VOLVER AL MAPA 🗺",
        shadowMode: "Modo Sombra",
        checkpointActive: "🚩 Punto de Control Activo",
        lowGravityText: "🌌 ZONA DE BAJA GRAVEDAD",
        hitNowText: "🎯 ¡GOLPEA AHORA!",
        bossShieldText: "🛡 ESCUDO ACTIVO",
        bossVulnText: "🎯 ¡ESCUDO CAÍDO! ¡ATACA!",
        signHint: "A/D: Correr • W/Espacio: Doble Salto y Pared • X/F: Fuego / Impulso • ❖ ¡Recoge Esmeraldas!",
        trollSignHint: "Aviso: ¡Ciertos Suelos Caen (-3♥), Ciertos [?] Lanzan Uranio (-3♥), Ciertos ❖ Teletransportan al Inicio!",
        levelWord: "Nivel",
        worldWord: "MUNDO",
        worldRegions: ["ZONA 1: CAVERNAS DE CRISTAL", "ZONA 2: CIBER MAGMA", "ZONA 3: VACÍO CUÁNTICO", "ZONA 4: ABISMO CÓSMICO"],
        levelDescTemplate: "¡Recoge Esmeraldas Antiguas (❖), supera las trampas y llega al portal de salida (🌀)!",
        bossDescTemplate: "¡Batalla de Jefe! ¡Esquiva las ondas de choque y golpea al Jefe cuando baje su escudo!",
        trollDescTemplate: "¡Trampa Trol! Ciertos suelos caen (-3♥), bloques [?] lanzan Uranio (-3♥) y ❖ falsas te envían al inicio!",
        levelShortNames: [
            "Cueva Cristal", "Paso Estalactita", "Gigante Cristal ☠", "Pasillo Sierras", "Agujero Gusano",
            "Verdugo Oscuro ☠", "Gravedad Cero", "Abismo Frágil", "Torre Oscura", "Emperador ☠",
            "Valle de Lava", "Puente Carmesí", "Chimenea Fuego", "Línea Plasma", "Titán Magma ☠",
            "Cueva Obsidiana", "Campo Magnético", "Laberinto Rojo", "Paso Infierno", "Señor Carmesí ☠",
            "Sector Ciber", "Grieta Temporal", "Torre Láser", "Base Centinela", "Hyper-Mecha ☠",
            "Polvo Estelar", "Mina Oscura", "Tormenta Ciber", "Núcleo Cuántico", "Hiperión ☠",
            "Puerta del Vacío", "Puente Pesadilla", "Fortaleza Sombra", "Portales Caos", "Dragón del Caos ☠",
            "Senda Eternidad", "Guardia Élite", "Torre del Juicio", "Salón del Trono", "Dios-Emperador 👑"
        ],
        trollShortNames: [
            "Falso Inicio", "Sorpresa Uranio", "Espejismo ❖", "Puente Trampa", "Gigante Trol ☠",
            "Cueva Radio", "¡Al Inicio!", "Foso Oculto", "Triple Traición", "Verdugo Nuclear ☠",
            "Crisis Nerviosa", "Lluvia Atómica", "Test Paciencia", "Broma Final", "Emperador Trol 👑"
        ],
        tabs: ["👑 Casco (14)", "⚔️ Armas y Alas (14)", "🛡 Armadura (14)", "👁 Visor (12)", "✨ Aura (12)", "🧣 Capa (12)", "⚡ Mejoras (11)"]
    },
    fr: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 NIVEAUX • 10 MONDES SAISON COMPLÈTE",
        profileTag: "PROFIL DU JOUEUR",
        hudProfileTag: "PROFIL",
        emeraldLabel: "Émeraude Ancienne:",
        hudEmeraldLabel: "Émeraude:",
        coinLabel: "Cristal:",
        heartsText: "♥ ♥ ♥ 3 VIES",
        scoreLabel: "Score:",
        trollBadge: "TROLL",
        fpsLabel: "⚡ Images par Seconde (FPS)",
        fpsText: "120 FPS ULTRA FLUIDE",
        btnOpenCustomize: "🎨 PERSONNALISER HÉROS",
        btnHudCustomize: "🎨 Personnaliser",
        btnOpenShop: "🛒 BOUTIQUE D'AMÉLIORATIONS",
        btnPlayLevel: "JOUER LE NIVEAU ▶",
        btnCustomizeMain: "🎨 PERSONNALISER HÉROS (❖)",
        btnUnlockAll: "🔓 Tout Débloquer + 50❖ (Test)",
        controlsHint: "<strong>Commandes :</strong> A/D ou Flèches (Courir) • W/Espace (Double Saut & Saut Mural) • X/F/Shift (Boule de Feu / Ruée)",
        previewFeatures: "<span>❖ Collecte des Émeraudes -> Personnalise !</span><span>🚩 Points de Contrôle</span><span>⚙ Scies & Stalactites</span><span>👑 Combats de Boss</span>",
        custTitle: "🎨 STUDIO DE PERSONNALISATION",
        custSub: "Utilise les <strong>Émeraudes Anciennes (❖)</strong> pour personnaliser ton chevalier !",
        custPreview: "APERÇU EN DIRECT",
        btnCloseCustomize: "SAUVEGARDER ET CARTE ✓",
        shopTitle: "🛒 ARMURERIE D'AMÉLIORATIONS (CRISTAUX)",
        shopSub: "Dépense tes cristaux bleus (◆) pour débloquer armures, boucliers et boules de feu !",
        btnCloseShop: "RETOUR À LA CARTE ✓",
        settingsTitle: "⚙️ PARAMÈTRES DU JEU",
        settingsSub: "Gère les effets sonores, la musique de fond et la réinitialisation.",
        sfxLabel: "🔊 Effets Sonores (SFX)",
        musicLabel: "🎵 Musique de Fond",
        onText: "ACTIVÉ",
        offText: "COUPÉ",
        btnRestartLevel: "🔄 Recommencer le Niveau Actuel",
        btnResetAll: "⚠️ Réinitialiser Toute la Progression (Reset)",
        btnCloseSettings: "SAUVEGARDER ET RETOUR ✓",
        langModalTitle: "👅 CHOIX DE LA LANGUE",
        langModalSub: "Choisissez la langue du jeu (9 Langues) :",
        btnCloseLang: "SAUVEGARDER LA LANGUE ✓",
        profileNameLabel: "✏️ NOM DU PERSONNAGE (ÉCRIS CE QUE TU VEUX)",
        profileAttrTitle: "⚔️ CARACTÉRISTIQUES ET ÉQUIPEMENT",
        profilePickerTitle: "🖼️ CHOISIR PHOTO DE PROFIL (30 AVATARS)",
        btnCloseProfile: "SAUVEGARDER ET QUITTER ✕",
        trollModalPill: "🤬 MODE RAGE SPÉCIAL • 50 NIVEAUX",
        trollModalTitle: "😡 MODE TROLL (50 NIVEAUX PIÉGÉS)",
        trollModalSub: "Attention ! Certains sols s'effondrent (<strong>-3 ♥</strong>), certains blocs <strong>[?]</strong> larguent des <strong>Bombes à l'Uranium (☢️ -3 ♥)</strong> et de fausses <strong>Émeraudes (❖)</strong> téléportent au départ !",
        btnPlayTroll: "😡 JOUER LE NIVEAU TROLL ▶",
        btnUnlockAllTroll: "🔓 Débloquer les 50 Niveaux Troll",
        btnCloseTroll: "RETOUR À LA CARTE NORMALE ✕",
        pauseTitle: "JEU EN PAUSE",
        pauseSub: "Les grottes sombres t'attendent...",
        gameOverTitle: "VAINCU PAR LES TÉNÈBRES !",
        gameOverSub: "Achète des améliorations ou réessaie le niveau !",
        victoryTitle: "✨ NIVEAU TERMINÉ !",
        finalVictoryTitle: "👑 ABÎME NÉON CONQUIS !",
        btnResume: "REPRENDRE",
        btnNextLevel: "NIVEAU SUIVANT ▶",
        btnRestart: "RECOMMENCER LE NIVEAU ↻",
        btnToMap: "QUITTER LE NIVEAU ET RETOUR À LA CARTE 🗺",
        shadowMode: "Mode Ombre",
        checkpointActive: "🚩 Point de Contrôle Actif",
        lowGravityText: "🌌 ZONE À FAIBLE GRAVITÉ",
        hitNowText: "🎯 FRAPPE MAINTENANT !",
        bossShieldText: "🛡 BOUCLIER ACTIF",
        bossVulnText: "🎯 BOUCLIER DÉSACTIVÉ ! ATTAQUE !",
        signHint: "A/D : Courir • W/Espace : Double Saut & Mur • X/F : Feu / Ruée • ❖ Collecte les Émeraudes !",
        trollSignHint: "Attention : Sols Piégés (-3♥), Blocs [?] Uranium (-3♥), Fausses ❖ Téléportent au Départ !",
        levelWord: "Niveau",
        worldWord: "MONDE",
        worldRegions: ["ZONE 1 : GROTTES DE CRISTAL", "ZONE 2 : CYBER MAGMA", "ZONE 3 : VIDE QUANTIQUE", "ZONE 4 : ABÎME COSMIQUE"],
        levelDescTemplate: "Collecte les Émeraudes Anciennes (❖), évite les pièges et atteins le portail (🌀) !",
        bossDescTemplate: "Combat de Boss ! Esquive les ondes de choc et frappe le Boss quand son bouclier tombe !",
        trollDescTemplate: "Alerte Troll ! Certains sols tombent (-3♥), des blocs [?] larguent de l'Uranium (-3♥) et de fausses ❖ renvoient au départ !",
        levelShortNames: [
            "Grotte Cristal", "Passe Stalactite", "Géant Cristal ☠", "Couloir Scies", "Trou de Ver",
            "Bourreau ☠", "Gravité Zéro", "Abîme Fragile", "Tour Sombre", "Empereur ☠",
            "Vallée de Lave", "Pont Pourpre", "Cheminée de Feu", "Ligne Plasma", "Titan Magma ☠",
            "Grotte Obsidienne", "Champ Magnétique", "Labyrinthe Rouge", "Passe Enfer", "Seigneur Pourpre ☠",
            "Secteur Cyber", "Faille Temporelle", "Tour Laser", "Base Sentinelle", "Hyper-Mecha ☠",
            "Poussière Étoile", "Mine Sombre", "Tempête Cyber", "Cœur Quantique", "Hypérion ☠",
            "Porte du Vide", "Pont Cauchemar", "Citadelle Ombre", "Portails Chaos", "Dragon du Chaos ☠",
            "Voie Éternité", "Garde d'Élite", "Tour du Destin", "Salle du Trône", "Dieu-Empereur 👑"
        ],
        trollShortNames: [
            "Faux Départ", "Surprise Uranium", "Mirage Émeraude", "Pont Piégé", "Géant Troll ☠",
            "Grotte Radio", "Retour Départ !", "Fosse Cachée", "Triple Trahison", "Bourreau Nucléaire ☠",
            "Crise de Nerfs", "Pluie Atomique", "Test Patience", "Farce Finale", "Empereur Troll 👑"
        ],
        tabs: ["👑 Casque (14)", "⚔️ Armes & Ailes (14)", "🛡 Armure (14)", "👁 Visière (12)", "✨ Aura (12)", "🧣 Cape (12)", "⚡ Améliorations (11)"]
    },
    ko: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100 스테이지 • 10 월드 풀 시즌",
        profileTag: "플레이어 프로필",
        hudProfileTag: "프로필",
        emeraldLabel: "고대 에메랄드:",
        hudEmeraldLabel: "에메랄드:",
        coinLabel: "크리스탈:",
        heartsText: "♥ ♥ ♥ 생명 3개",
        scoreLabel: "점수:",
        trollBadge: "트롤",
        fpsLabel: "⚡ 프레임 속도 (FPS 엔진)",
        fpsText: "120 FPS 초고속",
        btnOpenCustomize: "🎨 캐릭터 커스터마이징",
        btnHudCustomize: "🎨 꾸미기",
        btnOpenShop: "🛒 강화 상점",
        btnPlayLevel: "스테이지 시작 ▶",
        btnCustomizeMain: "🎨 캐릭터 꾸미기 (❖)",
        btnUnlockAll: "🔓 100 스테이지 전체 해금 + 50❖ (테스트)",
        controlsHint: "<strong>조작법:</strong> A/D 또는 방향키 (달리기) • W/스페이스바 (2단 점프 & 벽 점프) • X/F/Shift (파이어볼 / 대시)",
        previewFeatures: "<span>❖ 고대 에메랄드 수집 -> 캐릭터 꾸미기!</span><span>🚩 체크포인트 시스템</span><span>⚙ 회전 톱날 & 종유석</span><span>👑 보스전</span>",
        custTitle: "🎨 캐릭터 커스터마이징 스튜디오",
        custSub: "스테이지에서 모은 <strong>고대 에메랄드 (❖)</strong>로 나만의 사이버 기사를 꾸며보세요!",
        custPreview: "실시간 캐릭터 미리보기",
        btnCloseCustomize: "저장 후 지도로 돌아가기 ✓",
        shopTitle: "🛒 강화 무기고 (크리스탈 상점)",
        shopSub: "푸른 크리스탈(◆)을 사용해 영구적인 장갑, 보호막, 파이어볼을 해금하세요!",
        btnCloseShop: "지도로 돌아가기 ✓",
        settingsTitle: "⚙️ 게임 설정",
        settingsSub: "효과음, 배경 음악 및 진행 초기화 옵션을 관리합니다.",
        sfxLabel: "🔊 효과음 (SFX)",
        musicLabel: "🎵 배경 음악",
        onText: "켜짐",
        offText: "꺼짐",
        btnRestartLevel: "🔄 현재 스테이지 다시 시작",
        btnResetAll: "⚠️ 모든 진행 데이터 초기화",
        btnCloseSettings: "설정 저장 및 돌아가기 ✓",
        langModalTitle: "👅 언어 선택 / LANGUAGE",
        langModalSub: "원하는 게임 언어를 선택하세요 (9개 국어):",
        btnCloseLang: "언어 저장 및 닫기 ✓",
        profileNameLabel: "✏️ 캐릭터 이름 (원하는 대로 입력)",
        profileAttrTitle: "⚔️ 캐릭터 능력치 및 장비",
        profilePickerTitle: "🖼️ 프로필 사진 선택 (30종 아바타)",
        btnCloseProfile: "프로필 저장 및 나가기 ✕",
        trollModalPill: "🤬 특별 분노 모드 • 50 스테이지",
        trollModalTitle: "😡 트롤 모드 (50개 함정 스테이지)",
        trollModalSub: "주의! 특정 바닥은 갑자기 무너지며(<strong>-3 ♥</strong>), 특정 <strong>[?]</strong> 박스는 <strong>우라늄 폭탄(☢️ -3 ♥)</strong>을 떨어뜨리고, 가짜 <strong>고대 에메랄드(❖)</strong>는 시작 지점으로 순간이동시킵니다!",
        btnPlayTroll: "😡 트롤 스테이지 시작 ▶",
        btnUnlockAllTroll: "🔓 50개 트롤 스테이지 모두 해금",
        btnCloseTroll: "일반 지도로 돌아가기 ✕",
        pauseTitle: "게임 일시정지",
        pauseSub: "어두운 동굴이 당신을 기다립니다...",
        gameOverTitle: "어둠에 패배했습니다!",
        gameOverSub: "상점에서 강화를 구매하거나 다시 도전하세요!",
        victoryTitle: "✨ 스테이지 클리어!",
        finalVictoryTitle: "👑 네온 심연 완전 정복!",
        btnResume: "계속하기",
        btnNextLevel: "다음 스테이지 ▶",
        btnRestart: "다시 시작 ↻",
        btnToMap: "스테이지 나가기 및 월드 맵으로 🗺",
        shadowMode: "섀도우 모드",
        checkpointActive: "🚩 체크포인트 활성화",
        lowGravityText: "🌌 저중력 구역",
        hitNowText: "🎯 지금 공격!",
        bossShieldText: "🛡 보호막 활성",
        bossVulnText: "🎯 보호막 해제! 지금 공격!",
        signHint: "A/D: 이동 • W/Space: 2단 점프 & 벽 점프 • X/F: 파이어볼 / 대시 • ❖ 에메랄드 수집!",
        trollSignHint: "주의: 함정 바닥 붕괴(-3♥), 함정 [?] 우라늄 투하(-3♥), 가짜 ❖ 처음으로 이동!",
        levelWord: "스테이지",
        worldWord: "월드",
        worldRegions: ["지역 1: 수정 동굴", "지역 2: 사이버 마그마", "지역 3: 양자 공허", "지역 4: 우주 심연"],
        levelDescTemplate: "고대 에메랄드(❖)를 모으고 함정을 피해 출구 포털(🌀)에 도달하세요!",
        bossDescTemplate: "보스전! 충격파를 피하고 보스의 보호막이 꺼졌을 때 머리를 밟거나 공격하세요!",
        trollDescTemplate: "트롤 함정 주의! 특정 바닥이 무너지고(-3♥), 특정 [?]에서 우라늄이 떨어지며(-3♥), 가짜 ❖는 처음으로 보냅니다!",
        levelShortNames: [
            "수정 동굴", "종유석 통로", "수정 거인 ☠", "톱날 복도", "웜홀 미로",
            "지하 처형자 ☠", "무중력 구역", "무너지는 심연", "어둠의 탑", "암흑 황제 ☠",
            "용암 계곡", "진홍 다리", "화염 굴뚝", "플라즈마 라인", "마그마 타이탄 ☠",
            "흑요석 동굴", "자기장 이상", "진홍 미로", "지옥 통로", "진홍 군주 ☠",
            "사이버 섹터", "시간의 균열", "레이저 타워", "파수꾼 기지", "하이퍼 메카 ☠",
            "별빛 심연", "어둠의 광산", "사이버 폭풍", "양자 코어", "하이페리온 ☠",
            "공허의 문", "악몽의 다리", "그림자 성채", "혼돈의 포털", "혼돈의 드래곤 ☠",
            "영원의 길", "정예 수비대", "파멸의 탑", "왕좌의 회랑", "신성 황제 👑"
        ],
        trollShortNames: [
            "가짜 시작", "우라늄 깜짝상자", "에메랄드 신기루", "무너지는 다리", "트롤 거인 ☠",
            "방사능 동굴", "처음으로!", "보이지 않는 구덩이", "삼중 배신", "핵 처형자 ☠",
            "분노 폭발", "우라늄 폭우", "인내심 테스트", "마지막 장난", "트롤 황제 👑"
        ],
        tabs: ["👑 투구 (14)", "⚔️ 무기 & 날개 (14)", "🛡 갑옷 (14)", "👁 바이저 (12)", "✨ 오라 (12)", "🧣 망토 (12)", "⚡ 강화 (11)"]
    },
    zh: {
        gameTitle: "Marinext 2100",
        seasonBadge: "100关卡 • 10世界完整赛季",
        profileTag: "玩家资料",
        hudProfileTag: "资料",
        emeraldLabel: "远古翡翠:",
        hudEmeraldLabel: "翡翠:",
        coinLabel: "水晶:",
        heartsText: "♥ ♥ ♥ 3条生命",
        scoreLabel: "分数:",
        trollBadge: "整蛊",
        fpsLabel: "⚡ 帧率引擎 (FPS)",
        fpsText: "120 FPS 极致流畅",
        btnOpenCustomize: "🎨 角色自定义",
        btnHudCustomize: "🎨 装扮",
        btnOpenShop: "🛒 强化商店",
        btnPlayLevel: "开始关卡 ▶",
        btnCustomizeMain: "🎨 角色自定义 (❖)",
        btnUnlockAll: "🔓 解锁全部100关 + 50❖ (测试)",
        controlsHint: "<strong>操作说明:</strong> A/D或方向键 (奔跑) • W/空格 (二段跳与蹬墙跳) • X/F/Shift (火球 / 冲刺)",
        previewFeatures: "<span>❖ 收集远古翡翠 -> 装扮角色！</span><span>🚩 存档点系统</span><span>⚙ 飞锯与钟乳石</span><span>👑 传奇首领战</span>",
        custTitle: "🎨 角色自定义工坊",
        custSub: "使用关卡中收集的<strong>远古翡翠 (❖)</strong>打造专属于你的赛博骑士！",
        custPreview: "实时角色预览",
        btnCloseCustomize: "保存并返回地图 ✓",
        shopTitle: "🛒 强化军械库 (水晶商店)",
        shopSub: "消耗蓝色水晶 (◆) 解锁永久装甲、护盾和等离子火球！",
        btnCloseShop: "返回地图 ✓",
        settingsTitle: "⚙️ 游戏设置",
        settingsSub: "在此管理音效、背景音乐及重置游戏进度。",
        sfxLabel: "🔊 音效 (SFX)",
        musicLabel: "🎵 背景音乐",
        onText: "开启",
        offText: "关闭",
        btnRestartLevel: "🔄 重新开始当前关卡",
        btnResetAll: "⚠️ 重置所有游戏进度",
        btnCloseSettings: "保存设置并返回 ✓",
        langModalTitle: "👅 语言选择 / LANGUAGE",
        langModalSub: "请在下方选择游戏语言 (9种语言):",
        btnCloseLang: "保存语言并退出 ✓",
        profileNameLabel: "✏️ 角色名称 (自由输入)",
        profileAttrTitle: "⚔️ 角色属性与装备",
        profilePickerTitle: "🖼️ 选择头像 (30款独立头像)",
        btnCloseProfile: "保存资料并退出 ✕",
        trollModalPill: "🤬 特殊暴怒模式 • 50关",
        trollModalTitle: "😡 整蛊模式 (50个陷阱关卡)",
        trollModalSub: "注意！特定地面会突然塌陷(<strong>-3 ♥</strong>)，特定<strong>[?]</strong>方块会降下<strong>铀炸弹(☢️ -3 ♥)</strong>，而假<strong>远古翡翠(❖)</strong>会将你传送回起点！",
        btnPlayTroll: "😡 开始整蛊关卡 ▶",
        btnUnlockAllTroll: "🔓 解锁全部50个整蛊关卡",
        btnCloseTroll: "返回普通地图 ✕",
        pauseTitle: "游戏已暂停",
        pauseSub: "黑暗洞穴正在等待着你...",
        gameOverTitle: "被黑暗吞噬！",
        gameOverSub: "前往商店购买强化或再次挑战！",
        victoryTitle: "✨ 关卡完成！",
        finalVictoryTitle: "👑 彻底征服霓虹深渊！",
        btnResume: "继续游戏",
        btnNextLevel: "下一关 ▶",
        btnRestart: "重新开始 ↻",
        btnToMap: "退出关卡并返回地图 🗺",
        shadowMode: "暗影模式",
        checkpointActive: "🚩 存档点已激活",
        lowGravityText: "🌌 低重力区域",
        hitNowText: "🎯 立即攻击！",
        bossShieldText: "🛡 护盾激活",
        bossVulnText: "🎯 护盾解除！立即攻击！",
        signHint: "A/D: 移动 • W/空格: 二段跳与蹬墙跳 • X/F: 火球 / 冲刺 • ❖ 收集远古翡翠！",
        trollSignHint: "警告：特定地面塌陷(-3♥)，特定[?]降下铀炸弹(-3♥)，假❖传送回起点！",
        levelWord: "关卡",
        worldWord: "世界",
        worldRegions: ["区域 1: 水晶洞穴", "区域 2: 赛博熔岩", "区域 3: 量子虚空", "区域 4: 宇宙深渊"],
        levelDescTemplate: "收集远古翡翠(❖)，躲避致命陷阱，抵达终点传送门(🌀)！",
        bossDescTemplate: "首领战！躲避冲击波，在首领护盾消失时踩击头部或发射火球！",
        trollDescTemplate: "整蛊警报！特定地面会塌陷(-3♥)，特定[?]会降下铀炸弹(-3♥)，假❖会将你送回起点！",
        levelShortNames: [
            "水晶洞穴", "钟乳石道", "水晶巨人 ☠", "飞锯走廊", "虫洞迷宫",
            "地牢行刑者 ☠", "零重力区", "崩塌深渊", "黑暗高塔", "暗黑大帝 ☠",
            "熔岩山谷", "深红大桥", "烈焰烟囱", "等离子线", "熔岩泰坦 ☠",
            "黑曜石洞", "磁场异常", "深红迷宫", "地狱通道", "深红领主 ☠",
            "赛博扇区", "时间裂隙", "激光高塔", "哨兵基地", "超能机甲 ☠",
            "星尘深渊", "暗黑矿坑", "赛博风暴", "量子核心", "海伯利安 ☠",
            "虚空之门", "噩梦大桥", "暗影堡垒", "混沌传送", "混沌巨龙 ☠",
            "永恒之路", "精英卫队", "末日高塔", "王座长廊", "神皇大帝 👑"
        ],
        trollShortNames: [
            "虚假起点", "铀弹惊喜", "翡翠幻影", "陷阱大桥", "整蛊巨人 ☠",
            "辐射洞穴", "回到起点！", "隐形深坑", "三重背叛", "核能行刑者 ☠",
            "暴怒崩溃", "原子暴雨", "耐心测试", "终极恶作剧", "整蛊大帝 👑"
        ],
        tabs: ["👑 头盔 (14)", "⚔️ 武器与翅膀 (14)", "🛡 装甲 (14)", "👁 面罩 (12)", "✨ 光环 (12)", "🧣 披风 (12)", "⚡ 强化 (11)"]
    },
    ja: {
        gameTitle: "Marinext 2100",
        seasonBadge: "全100ステージ • 10ワールド完全版",
        profileTag: "プロフィール",
        hudProfileTag: "プロフィール",
        emeraldLabel: "古代エメラルド:",
        hudEmeraldLabel: "エメラルド:",
        coinLabel: "クリスタル:",
        heartsText: "♥ ♥ ♥ ライフ3",
        scoreLabel: "スコア:",
        trollBadge: "トロール",
        fpsLabel: "⚡ フレームレート (FPS)",
        fpsText: "120 FPS 超なめらか",
        btnOpenCustomize: "🎨 キャラカスタマイズ",
        btnHudCustomize: "🎨 カスタム",
        btnOpenShop: "🛒 アップグレード店",
        btnPlayLevel: "ステージ開始 ▶",
        btnCustomizeMain: "🎨 キャラカスタマイズ (❖)",
        btnUnlockAll: "🔓 全100ステージ解放 + 50❖ (テスト)",
        controlsHint: "<strong>操作方法:</strong> A/Dまたは矢印キー (走る) • W/スペース (二段ジャンプ＆壁ジャンプ) • X/F/Shift (ファイアボール / ダッシュ)",
        previewFeatures: "<span>❖ 古代エメラルド収集 -> キャラカスタム！</span><span>🚩 チェックポイント</span><span>⚙ 回転ノコギリ＆鍾乳石</span><span>👑 ボスバトル</span>",
        custTitle: "🎨 キャラクターカスタマイズスタジオ",
        custSub: "ステージで集めた<strong>古代エメラルド (❖)</strong>を使ってサイバー騎士を自由にデザインしよう！",
        custPreview: "リアルタイムプレビュー",
        btnCloseCustomize: "保存してマップへ戻る ✓",
        shopTitle: "🛒 強化アーモリー (クリスタルショップ)",
        shopSub: "ブルークリスタル(◆)を使って永久アーマー、シールド、プラズマファイアを解放しよう！",
        btnCloseShop: "マップへ戻る ✓",
        settingsTitle: "⚙️ ゲーム設定",
        settingsSub: "効果音、BGM、および進行状況のリセットを管理します。",
        sfxLabel: "🔊 効果音 (SFX)",
        musicLabel: "🎵 バックグラウンド音楽",
        onText: "オン",
        offText: "オフ",
        btnRestartLevel: "🔄 現在のステージをやり直す",
        btnResetAll: "⚠️ 全ゲーム進行状況をリセット",
        btnCloseSettings: "設定を保存して戻る ✓",
        langModalTitle: "👅 言語選択 / LANGUAGE",
        langModalSub: "ゲームの言語を選択してください (全9言語):",
        btnCloseLang: "言語を保存して閉じる ✓",
        profileNameLabel: "✏️ キャラクター名 (自由に入力)",
        profileAttrTitle: "⚔️ キャラクター能力＆装備",
        profilePickerTitle: "🖼️ プロフィール画像を選択 (全30種)",
        btnCloseProfile: "保存して閉じる ✕",
        trollModalPill: "🤬 特別激怒モード • 全50ステージ",
        trollModalTitle: "😡 トロールモード (50の罠ステージ)",
        trollModalSub: "注意！特定の床が突然崩れ(<strong>-3 ♥</strong>)、特定の<strong>[?]</strong>箱から<strong>ウラン爆弾(☢️ -3 ♥)</strong>が降り注ぎ、偽の<strong>古代エメラルド(❖)</strong>はスタート地点へ強制ワープさせます！",
        btnPlayTroll: "😡 トロールステージ開始 ▶",
        btnUnlockAllTroll: "🔓 全50トロールステージを解放",
        btnCloseTroll: "通常マップへ戻る ✕",
        pauseTitle: "一時停止中",
        pauseSub: "暗黒の洞窟があなたを待っている...",
        gameOverTitle: "闇に敗北した！",
        gameOverSub: "ショップで強化するか、もう一度挑戦しよう！",
        victoryTitle: "✨ ステージクリア！",
        finalVictoryTitle: "👑 ネオンの深淵を完全制覇！",
        btnResume: "再開する",
        btnNextLevel: "次のステージ ▶",
        btnRestart: "最初からやり直す ↻",
        btnToMap: "ステージを出てマップへ戻る 🗺",
        shadowMode: "シャドウモード",
        checkpointActive: "🚩 チェックポイント有効",
        lowGravityText: "🌌 低重力ゾーン",
        hitNowText: "🎯 今だ、攻撃！",
        bossShieldText: "🛡 シールド展開中",
        bossVulnText: "🎯 シールド解除！今すぐ攻撃！",
        signHint: "A/D: 走る • W/Space: 二段＆壁ジャンプ • X/F: ファイア / ダッシュ • ❖ エメラルドを集めよう！",
        trollSignHint: "警告：特定の床が崩落(-3♥)、特定の[?]からウラン爆弾(-3♥)、偽の❖で最初へワープ！",
        levelWord: "ステージ",
        worldWord: "ワールド",
        worldRegions: ["エリア1: クリスタル洞窟", "エリア2: サイバーマグマ", "エリア3: 量子ヴォイド", "エリア4: コズミック深淵"],
        levelDescTemplate: "古代エメラルド(❖)を集め、罠を突破してゴールポータル(🌀)を目指そう！",
        bossDescTemplate: "ボス戦！衝撃波をかわし、ボスのシールドが消えた瞬間に頭を踏むか攻撃しよう！",
        trollDescTemplate: "トロール罠注意！特定の床が崩れ(-3♥)、特定の[?]からウラン爆弾が降り(-3♥)、偽の❖はスタートへ戻します！",
        levelShortNames: [
            "クリスタル洞窟", "鍾乳石の道", "水晶の巨人 ☠", "回転ノコギリ回廊", "ワームホール迷宮",
            "地下の処刑人 ☠", "ゼロ重力", "崩落の深淵", "暗黒の塔", "暗黒皇帝 ☠",
            "溶岩の谷", "紅蓮の橋", "火炎の煙突", "プラズマライン", "マグマタイタン ☠",
            "黒曜石の洞窟", "磁場異常", "紅蓮の迷宮", "灼熱の回廊", "紅蓮の覇王 ☠",
            "サイバーセクター", "時空の裂け目", "レーザータワー", "センチネル基地", "ハイパーメカ ☠",
            "星屑の深淵", "暗黒鉱山", "サイバー嵐", "量子コア", "ハイペリオン ☠",
            "虚無の門", "悪夢の橋", "影の城塞", "カオスポータル", "カオスドラゴン ☠",
            "永遠の回廊", "エリート親衛隊", "終焉の塔", "玉座の間", "神聖皇帝 👑"
        ],
        trollShortNames: [
            "偽りのスタート", "ウランの罠", "エメラルド蜃気楼", "崩れる罠橋", "トロール巨人 ☠",
            "放射能の洞窟", "振り出しへ！", "見えない落とし穴", "三重の裏切り", "核の処刑人 ☠",
            "激怒の陸橋", "アトムの豪雨", "忍耐テスト", "最後の悪戯", "トロール皇帝 👑"
        ],
        tabs: ["👑 兜 (14)", "⚔️ 武器＆翼 (14)", "🛡 鎧 (14)", "👁 バイザー (12)", "✨ オーラ (12)", "🧣 マント (12)", "⚡ 強化 (11)"]
    }
};
if (typeof window !== "undefined" && typeof window.ensureFullLangDict === "function") {
    window.ensureFullLangDict(LANG_DICT);
}


// ============================================================================
// 🏆 GOOGLE PLAY GAMES & IN-GAME MULTI-LANGUAGE ACHIEVEMENTS ENGINE
// ============================================================================
const ACHIEVEMENTS_CATALOG = [
    {
        id: "ach_first_blood",
        pgId: "CgkIs7CE4MoREAIQBg",
        xp: 500,
        rewardEmeralds: 5,
        rewardCoins: 50,
        icon: "⚔️",
        tr: { title: "İlk Zafer!", desc: "İlk seviyeyi başarıyla tamamla!" },
        en: { title: "First Blood!", desc: "Clear your very first level!" },
        ko: { title: "첫 번째 승리!", desc: "첫 번째 스테이지를 클리어하세요!" },
        ja: { title: "最初の勝利！", desc: "最初のステージをクリアしよう！" },
        zh: { title: "首战告捷！", desc: "成功通关你的第一个关卡！" },
        ru: { title: "Первая Победа!", desc: "Пройдите свой первый уровень!" },
        es: { title: "¡Primera Victoria!", desc: "¡Supera tu primer nivel!" },
        fr: { title: "Première Victoire !", desc: "Terminez votre tout premier niveau !" },
        it: { title: "Prima Vittoria!", desc: "Completa il tuo primissimo livello!" }
    },
    {
        id: "ach_world_1",
        pgId: "CgkIs7CE4MoREAIQBw",
        xp: 1000,
        rewardEmeralds: 10,
        rewardCoins: 100,
        icon: "💎",
        tr: { title: "Kristal Fatihi", desc: "10. Bölümü geç ve 1. Boss'u dize getir!" },
        en: { title: "Crystal Conqueror", desc: "Clear Level 10 and defeat Boss 1!" },
        ko: { title: "수정 정복자", desc: "10스테이지를 클리어하고 첫 보스를 격파하세요!" },
        ja: { title: "クリスタルの覇者", desc: "ステージ10をクリアして第1ボスを撃破！" },
        zh: { title: "水晶征服者", desc: "通过第10关并击败首位首领！" },
        ru: { title: "Покоритель Кристаллов", desc: "Пройдите 10 уровень и одолейте первого Босса!" },
        es: { title: "Conquistador de Cristal", desc: "¡Supera el Nivel 10 y vence al Jefe 1!" },
        fr: { title: "Conquérant de Cristal", desc: "Terminez le Niveau 10 et battez le Boss 1 !" },
        it: { title: "Conquistatore di Cristallo", desc: "Supera il Livello 10 e sconfiggi il Boss 1!" }
    },
    {
        id: "ach_world_2",
        pgId: "CgkIs7CE4MoREAIQCA",
        xp: 1500,
        rewardEmeralds: 15,
        rewardCoins: 150,
        icon: "🌋",
        tr: { title: "Magma Hükümdarı", desc: "20. Bölümü geç ve Magma Titanı'nı yen!" },
        en: { title: "Magma Overlord", desc: "Clear Level 20 and slay the Magma Titan!" },
        ko: { title: "마그마 군주", desc: "20스테이지를 클리어하고 마그마 타이탄을 처치하세요!" },
        ja: { title: "マグマの支配者", desc: "ステージ20をクリアしてマグマタイタンを討伐！" },
        zh: { title: "熔岩霸主", desc: "通过第20关并斩杀熔岩泰坦！" },
        ru: { title: "Повелитель Магмы", desc: "Пройдите 20 уровень и победите Титана Магмы!" },
        es: { title: "Señor del Magma", desc: "¡Supera el Nivel 20 y derrota al Titán de Magma!" },
        fr: { title: "Seigneur du Magma", desc: "Terminez le Niveau 20 et vainquez le Titan de Magma !" },
        it: { title: "Signore del Magma", desc: "Supera il Livello 20 e sconfiggi il Titano di Magma!" }
    },
    {
        id: "ach_sub_master",
        pgId: "CgkIs7CE4MoREAIQCQ",
        xp: 800,
        rewardEmeralds: 8,
        rewardCoins: 80,
        icon: "🛗",
        tr: { title: "Yeraltı Ajanı", desc: "Alt platform görevini tamamla ve asansörle dön!" },
        en: { title: "Underground Agent", desc: "Complete an underground sub-mission!" },
        ko: { title: "지하 특수요원", desc: "지하 서브 미션을 완수하고 복귀하세요!" },
        ja: { title: "地下のエージェント", desc: "地下ミッションを達成して生還せよ！" },
        zh: { title: "地底特工", desc: "成功完成地下关卡分支任务！" },
        ru: { title: "Подземный Агент", desc: "Завершите подземную миссию и вернитесь!" },
        es: { title: "Agente Subterráneo", desc: "¡Completa una sub-misión subterránea y regresa!" },
        fr: { title: "Agent Souterrain", desc: "Accomplissez une sous-mission souterraine !" },
        it: { title: "Agente Sotterraneo", desc: "Completa una missione sotterranea e risali!" }
    },
    {
        id: "ach_speedrunner",
        pgId: "CgkIs7CE4MoREAIQCg",
        xp: 1200,
        rewardEmeralds: 10,
        rewardCoins: 100,
        icon: "⚡",
        tr: { title: "Siber Şimşek", desc: "Bir seviyeyi 30 saniyenin altında bitir!" },
        en: { title: "Cyber Speedrunner", desc: "Finish any level in under 30 seconds!" },
        ko: { title: "사이버 스피드러너", desc: "30초 이내에 스테이지를 완료하세요!" },
        ja: { title: "サイバースピードスター", desc: "30秒未満でステージをクリアせよ！" },
        zh: { title: "赛博极速者", desc: "在30秒内闪电通关任意关卡！" },
        ru: { title: "Кибер-Молния", desc: "Пройдите любой уровень быстрее 30 секунд!" },
        es: { title: "Relámpago Cíber", desc: "¡Termina cualquier nivel en menos de 30 segundos!" },
        fr: { title: "Éclair Cyber", desc: "Terminez un niveau en moins de 30 secondes !" },
        it: { title: "Fulmine Cyber", desc: "Completa qualsiasi livello in meno di 30 secondi!" }
    },
    {
        id: "ach_flawless",
        pgId: "CgkIs7CE4MoREAIQCw",
        xp: 1000,
        rewardEmeralds: 10,
        rewardCoins: 100,
        icon: "👑",
        tr: { title: "Kusursuz Şampiyon", desc: "Hiç can kaybetmeden 3 yıldız kazan!" },
        en: { title: "Flawless Victor", desc: "Clear a stage with full HP and 3 stars!" },
        ko: { title: "무결점 챔피언", desc: "피해 없이 3성으로 스테이지를 클리어하세요!" },
        ja: { title: "完全無欠の勝者", desc: "ノーダメージかつ3つ星でクリア！" },
        zh: { title: "无伤大师", desc: "满血达成3星通关！" },
        ru: { title: "Безупречный Чемпион", desc: "Пройдите уровень без урона на 3 звезды!" },
        es: { title: "Campeón Impecable", desc: "¡Supera un nivel sin perder vida y con 3 estrellas!" },
        fr: { title: "Vainqueur Parfait", desc: "Terminez un niveau sans perdre de vie avec 3 étoiles !" },
        it: { title: "Campione Impeccabile", desc: "Supera un livello a piena salute con 3 stelle!" }
    },
    {
        id: "ach_world_5",
        pgId: "CgkIs7CE4MoREAIQDA",
        xp: 2500,
        rewardEmeralds: 20,
        rewardCoins: 200,
        icon: "❄️",
        tr: { title: "Buzul Efendisi", desc: "50. Bölüm dönüm noktasına ulaş!" },
        en: { title: "Glacial Master", desc: "Reach the Level 50 milestone!" },
        ko: { title: "빙하 마스터", desc: "50스테이지 마일스톤에 도달하세요!" },
        ja: { title: "氷河の巨匠", desc: "ステージ50の節目に到達！" },
        zh: { title: "冰川宗师", desc: "达成突破第50关里程碑！" },
        ru: { title: "Владыка Льда", desc: "Достигните 50 уровня!" },
        es: { title: "Maestro Glacial", desc: "¡Alcanza el hito del Nivel 50!" },
        fr: { title: "Maître Glaciaire", desc: "Atteignez le cap du Niveau 50 !" },
        it: { title: "Maestro Glaciale", desc: "Raggiungi il traguardo del Livello 50!" }
    },
    {
        id: "ach_campaign_completed",
        pgId: "CgkIs7CE4MoREAIQDQ",
        xp: 5000,
        rewardEmeralds: 50,
        rewardCoins: 500,
        icon: "🌌",
        tr: { title: "Evrenin Hükümdarı", desc: "100. Bölümü bitir ve Evren Hükümdarını yen!" },
        en: { title: "Ruler of the Universe", desc: "Beat Level 100 and claim the Imperial Throne!" },
        ko: { title: "우주의 지배자", desc: "100스테이지를 정복하고 왕좌를 차지하세요!" },
        ja: { title: "全宇宙の統治者", desc: "ステージ100をクリアして宇宙の玉座へ！" },
        zh: { title: "全宇宙主宰", desc: "通关第100关并登顶帝国至尊王座！" },
        ru: { title: "Владыка Вселенной", desc: "Пройдите 100 уровень и займите Трон Вселенной!" },
        es: { title: "Soberano del Universo", desc: "¡Supera el Nivel 100 y conquista el Trono Imperial!" },
        fr: { title: "Maître de l'Univers", desc: "Terminez le Niveau 100 et conquérez le Trône Impérial !" },
        it: { title: "Sovrano dell'Universo", desc: "Completa il Livello 100 e conquista il Trono Imperiale!" }
    },
    {
        id: "ach_beyondverse_explorer",
        pgId: "CgkIs7CE4MoREAIQDg",
        xp: 2000,
        rewardEmeralds: 25,
        rewardCoins: 250,
        icon: "🌊",
        tr: { title: "Öte Evren Kaşifi", desc: "Öte Evren'de (Bölüm 101+) ilk bölümü tamamla!" },
        en: { title: "Beyondverse Explorer", desc: "Clear your first stage in the Beyondverse (Level 101+)!" },
        ko: { title: "비욘드버스 탐험가", desc: "비욘드버스(101스테이지+)에서 첫 스테이지를 클리어하세요!" },
        ja: { title: "ビヨンドバース探検家", desc: "ビヨンドバース（ステージ101+）の最初の面をクリア！" },
        zh: { title: "超维探险家", desc: "在超维宇宙（第101关+）通过你的首个关卡！" },
        ru: { title: "Исследователь Запределья", desc: "Пройдите свой первый уровень в Запределье (101+)!" },
        es: { title: "Explorador del Más Allá", desc: "¡Supera tu primera etapa en el Más Allá (Nivel 101+)!" },
        fr: { title: "Explorateur de l'Au-Delà", desc: "Terminez votre premier niveau dans l'Au-Delà (Niveau 101+) !" },
        it: { title: "Esploratore dell'Oltremondo", desc: "Completa il tuo primo livello nell'Oltremondo (Livello 101+)!" }
    },
    {
        id: "ach_relic_hunter",
        pgId: "CgkIs7CE4MoREAIQDw",
        xp: 2000,
        rewardEmeralds: 25,
        rewardCoins: 250,
        icon: "💎",
        tr: { title: "Yadigar Avcısı", desc: "Öte Evren'de gizli bir Yadigar Sandığı aç!" },
        en: { title: "Relic Hunter", desc: "Open a hidden Relic Chest in the Beyondverse!" },
        ko: { title: "유물 사냥꾼", desc: "비욘드버스에서 숨겨진 유물 상자를 여세요!" },
        ja: { title: "秘宝ハンター", desc: "ビヨンドバースの隠し秘宝チェストを開けよう！" },
        zh: { title: "遗迹猎人", desc: "在超维宇宙中开启一个隐藏遗迹宝箱！" },
        ru: { title: "Охотник за Реликвиями", desc: "Откройте скрытый сундук с реликвиями в Запределье!" },
        es: { title: "Cazador de Reliquias", desc: "¡Abre un Cofre de Reliquias oculto en el Más Allá!" },
        fr: { title: "Chasseur de Reliques", desc: "Ouvrez un coffre de reliques caché dans l'Au-Delà !" },
        it: { title: "Cacciatore di Reliquie", desc: "Apri un Forziere di Reliquie nascosto nell'Oltremondo!" }
    },
    {
        id: "ach_beyondverse_conqueror",
        pgId: "CgkIs7CE4MoREAIQEA",
        xp: 5000,
        rewardEmeralds: 75,
        rewardCoins: 750,
        icon: "🪞",
        tr: { title: "Öte Evren Fatihi", desc: "150. Bölümü geç ve Ayna Katedrali'ni fethet!" },
        en: { title: "Beyondverse Conqueror", desc: "Clear Level 150 and conquer the Mirror Cathedral!" },
        ko: { title: "비욘드버스 정복자", desc: "150스테이지를 클리어하고 거울 성당을 정복하세요!" },
        ja: { title: "ビヨンドバースの征服者", desc: "ステージ150をクリアして鏡面大聖堂を制覇せよ！" },
        zh: { title: "超维征服者", desc: "通过第150关并征服镜面大教堂！" },
        ru: { title: "Покоритель Запределья", desc: "Пройдите 150 уровень и покорите Зеркальный Собор!" },
        es: { title: "Conquistador del Más Allá", desc: "¡Supera el Nivel 150 y conquista la Catedral Espejo!" },
        fr: { title: "Conquérant de l'Au-Delà", desc: "Terminez le Niveau 150 et conquérez la Cathédrale Miroir !" },
        it: { title: "Conquistatore dell'Oltremondo", desc: "Completa il Livello 150 e conquista la Cattedrale Specchio!" }
    }
];

class Game {
    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d", { alpha: false }) || this.canvas.getContext("2d");
        this.viewW = 1280;
        this.viewH = 720;
        this.renderScale = 1;
        this._effectiveRenderScale = 1;
        this.qualityMode = "auto";
        this.autoPerfTier = "balanced";
        this.perfConfig = {
            tier: "balanced",
            baseScale: 1.0,
            minScale: 0.75,
            maxScale: 1.25,
            maxPixels: 1250000,
            allowShadowBlur: false,
            shadowCap: 0,
            fastTiles: true,
            fastGradients: true,
            maxParticles: 40,
            bgSporesCount: 22
        };
        this._hwProfile = null;
        this._nativeDisplayMetrics = null;
        this._thermalScaleMult = 1;
        this._multiWindowAutoPaused = false;
        this._styledLetterboxActive = false;
        this._cachedSafeTopThreshold = null;
        this._bgSkyGrad = null;
        this._bgSkyGradKey = "";
        this._mapBgDirty = true;
        this._lastFrozenDrawKey = "";
        this._lastHudFpsText = "";
        this._perfLowSamples = 0;
        this._perfHighSamples = 0;
        this._measuredFps = 60;
        this._resizeTimers = [];
        this._lastResizeSig = "";
        this._lastBudgetRs = 1;

        this.initPerformanceEngine();
        this.installCanvasPerfInterceptor(this.ctx);
        this.applyNativeDisplayMetricsFromBridge();
        this.resizeCanvas();
        this.initTouchControlsScale();
        window.addEventListener("resize", () => this.resizeCanvas());
        if (window.visualViewport) {
            window.visualViewport.addEventListener("resize", () => this.resizeCanvas());
        }
        window.addEventListener("orientationchange", () => this.scheduleCanvasResize([120]));

        this.previewCanvas = document.getElementById("customizePreviewCanvas");
        this.previewCtx = this.previewCanvas ? this.previewCanvas.getContext("2d") : null;
        if (this.previewCtx) this.installCanvasPerfInterceptor(this.previewCtx);
        this.previewDummy = null;
        this.activeCustTab = "helmet";

        this.charPreviewCanvas = document.getElementById("charPreviewCanvas");
        this.charPreviewCtx = this.charPreviewCanvas ? this.charPreviewCanvas.getContext("2d") : null;
        if (this.charPreviewCtx) this.installCanvasPerfInterceptor(this.charPreviewCtx);
        this.charPreviewDummy = null;
        this.activeCharFilter = "all";
        this.rewardedAdLoading = false;
        this.rewardedAdPreloaded = false;
        this.wakeLockSentinel = null;

        this.state = "map";
        this.invalidateHudCache();
        this.selectedLevel = 0;
        this.unlockedLevels = 1;
        this.unlockedAchievements = new Set();
        this.starsPerLevel = Array(100).fill(0);
        this.selectedWorldFilter = 0; // Default to World 1 (1-10) so 10 nodes fit in a single compact row without scrolling; -1 = Tümü (1-100)
        this.realPlayGamesLeaderboardEntries = [];
        this.cloudLeaderboardEntries = [];
        this.savedCheckpoint = null;
        this.checkpointFreeReviveUsed = false;
        this.levelTimeLimitSec = 0;
        this.levelTimeLeftSec = 0;
        this.timeExtensionsUsed = 0;
        this._isTimeExpiredModal = false;
        this._lastTimerWarnSec = -1;
        this._bossPowerUpDamageMult = 1;
        this.inSubChamber = false;
        this.subChamber = null;
        this.isAdPaused = false;
        this._interstitialInFlight = false;
        this._victoryEpoch = 0;
        this._studioReturnModalState = null;
        this._lastNextLevelClickMs = 0;
        this.jumpPads = [];
        this.windZones = [];
        this.laserGates = [];
        this.levelTick = 0;
        this.personalizedAds = true;
        this.feedbackStars = 5;
        this.feedbackCategory = "Öneri & Yeni Fikir";
        this.activeLbCategory = "score";
        this.activeLbScope = "global";
        this.totalCampaignScore = 0;
        this.bestSpeedrunMs = 0;
        this.claimedLbLeagues = [];
        this.levelStartTimeMs = performance.now();

        this.isTrollMode = false;
        this.selectedTrollLevel = 0;
        this.unlockedTrollLevels = 1;
        this.starsPerTrollLevel = Array(50).fill(0);
        this.selectedTrollTierFilter = 0;
        this.trollSpringTraps = [];
        this.trollAmbushZones = [];
        this.uraniumBombs = [];
        this.uraniumExplosions = [];
        this.pendingTrollDeathTimer = 0;

        this.walletCoins = 10;
        this.walletEmeralds = 8; // Starter Ancient Emeralds for early studio try-out
        this.walletGoldCoins = 40; // Starter Coin for Hero Character studio
        this.economyVersion = CURRENT_ECONOMY_VERSION;
        this.claimedMilestones = [];
        this.collectedGoldCoins = 0;
        this.ownedCharacters = ["default"];
        this.equippedHeroChar = "default";

        // Smart Non-Intrusive Google AdMob State
        this.reviveUsedInLevel = false;
        this.reviveCountInLevel = 0;
        this.doubleRewardUsedInLevel = false;
        this.levelsCompletedSinceLastAd = 0;
        this.lastInterstitialTime = 0;
        this.lastRewardedAdTime = 0;
        this.adTimerInterval = null;
        this.adMobInitialized = false;
        this._adMobInitPromise = null;
        this._rewardedPreloadPromise = null;
        this._lastUmpStatus = "none";

        // Google Play Billing v8 (Hybrid VIP Pass Subscriptions + Lifetime Remove Ads + Android TV Unlocks)
        this.billingEntitlements = {
            removeAdsLifetime: false,
            tvFullUnlock: false,
            tvVipLifetime: false,
            starterPackOwned: false,
            starterPackPurchaseTime: 0,
            starterPackBonusGranted: false,
            monotonicNowMs: 0,
            vipPassActive: false,
            autoRenewing: false,
            activeProductId: "",
            activeBasePlanId: "",
            purchaseTime: 0,
            verifiedOnline: false
        };
        this.billingCatalog = { ready: false, products: {} };
        this._vipExpiryGraceUntil = 0;
        this._pendingVipExpiryFinalize = false;
        this.vipDailySkipDate = "";
        this.vipDailySkipUsed = 0;
        this.vipDailySalaryDate = "";
        this.lifetimeBonusClaimed = false;
        this.starterPackBonusClaimed = false;
        this._pendingUpdateCheck = false;
        this.pendingVipPostPurchaseAction = null;
        this.levelFailStreakKey = "";
        this.levelFailStreak = 0;
        this._updateCheckInFlight = false;
        this._lastUpdateCheckAt = 0;
        this._updateModalDismissedThisSession = false;
        this._playUpdateReqSeq = 0;
        this._playUpdatePending = new Map();
        let cachedProdCode = 0;
        try {
            cachedProdCode = Number(localStorage.getItem("marinext_last_known_prod_code") || 0);
        } catch (e) {}
        this._versionTrackResolved = (cachedProdCode >= MARINEXT_APP_VERSION_CODE);
        this._isPreReleaseBuild = !this._versionTrackResolved;
        this._adMobInitGen = 0;
        this._adMobInitIsTesting = null;
        this._splashDismissed = false;
        this._billingFlowActive = false;
        this._billingFlowTimer = null;
        this._externalUiActive = false;
        this._externalUiTimer = null;
        this._modalOpenEpoch = 0;
        this._lastTvPadCtaLoggedEpoch = -1;
        this._pendingStartAfterTutorial = null;
        this.pendingBossPowerUp = null;
        this._bossPowerUpDamageMult = 1;
        this.initBillingSystem();

        setTimeout(() => {
            this.startSafeAdMobStartup();
        }, 600);
        setTimeout(() => this.checkAppUpdateOnStartup({ force: false }), 1600);
        setTimeout(() => this.checkStartupWhatsNew(), 2600);
        setTimeout(() => {
            if (window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
                window.MarinextTvPad.scheduleStartupIntroCheck(0);
            }
        }, 3800);
        setTimeout(() => this.fetchLiveCloudLeaderboard(), 900);
        setTimeout(async () => {
            await this.resolvePreReleaseSafetyAsync(2400);
            this.syncLiveCloudLeaderboard();
        }, (typeof window !== "undefined" && window.MarinextCloudBridge) ? 3500 : 1200);

        this.isAct2Mode = false;
        this.act2Unlocked = false;
        this.act2CelebrationClaimed = false;
        this._pendingLevel100VictoryModal = false;
        this._celFromLevel100Victory = false;
        this._act2CelAnimId = null;
        this.unlockedAct2Levels = 1;
        this.selectedAct2Level = 0;
        this.selectedAct2WorldFilter = 0;
        this.starsPerAct2Level = Array(50).fill(0);
        this.act2UnlockedAbilities = { dash: false, slam: false, timeSlow: false, companionDrone: false };
        this.act2RelicsOpened = {};
        this._devAct2Override = false;
        this.timeSlowTimer = 0;
        this.timeSlowCooldown = 0;
        this.phaseBlockState = 0;
        this.collectedSealKeys = 0;
        this.droneTargetTimer = 0;
        this.droneZapPos = null;
        this.chaseWall = null;
        this.risingHazard = null;
        this.phaseBlocks = [];
        this.crackedBlocks = [];
        this.gravityZones = [];
        this.reverseGravityZones = [];
        this.relicChests = [];
        this.sealKeys = [];
        this.bubbleStations = [];
        this.sporeClouds = [];
        this.shieldPads = [];

        this.ownedItems = [
            "skin_cyan",
            "helmet_crest",
            "gear_katana",
            "visor_slit",
            "aura_none",
            "cape_pink"
        ];
        this.disabledUpgrades = [];
        this.enabledVipUpgrades = [];
        this.enabledVipMk2 = [];

        this.equippedSkin = "cyan";
        this.equippedHelmet = "crest";
        this.equippedBackGear = "katana";
        this.equippedVisor = "slit";
        this.equippedAura = "none";
        this.equippedCape = "#ff2a85";

        this.playerName = "Gölge Şövalye";
        this.selectedAvatarId = "av_1";
        this.langAuto = true;
        this.lang = this.detectDeviceLanguage();

        this.loadProgress();

        // Automatically react if the user changes their phone / OS / browser language!
        window.addEventListener("languagechange", () => {
            if (this.langAuto) {
                this.lang = this.detectDeviceLanguage();
                this.applyLanguage();
            }
        });

        this.input = {
            left: false,
            right: false,
            jumpHeld: false,
            jumpPressed: false,
            firePressed: false
        };

        this.camera = { x: 0, y: 0, shake: 0 };
        this.bgSpores = Array.from({ length: 45 }, () => ({
            x: Math.random() * 2000,
            y: Math.random() * 720,
            r: Math.random() * 2.5 + 1,
            speedY: -(Math.random() * 0.4 + 0.15),
            phase: Math.random() * Math.PI * 2
        }));

        let savedFps = "auto";
        try {
            const rawFpsStr = localStorage.getItem("marinext_target_fps");
            if (rawFpsStr === "auto") {
                savedFps = "auto";
            } else {
                const rawFps = Number(rawFpsStr);
                if (rawFps === 30 || rawFps === 60 || rawFps === 120) savedFps = rawFps;
            }
            this.personalizedAds = localStorage.getItem("marinext_personalized_ads") !== "0";
        } catch (e) {}
        this.targetFps = savedFps;
        const initNumFps = this.getNumericTargetFps();
        this.frameInterval = 1000 / initNumFps;
        this.physicsStep = 1000 / 60;    // 16.666ms fixed physics step
        this.accumulator = 0;
        this.lastTime = performance.now();
        this.fpsFrames = 0;
        this.fpsLastCheck = performance.now();
        this.currentFps = initNumFps;
        this._measuredFps = initNumFps;
        this.guideHidden = false;
        try {
            this.guideHidden = localStorage.getItem("marinext_guide_hidden") === "1";
        } catch (e) {}
        this._ratePromptTimer = null;
        this._pausedByRateModal = false;

        this.buildMapNodes();
        this.buildTrollMapNodes();
        this.setupInputs();
        this.setupUI();
        this.syncMilestoneCustomizationUnlocks();
        this.updateMapUI();
        this.initWakeLock();
        this.initSplashIntro();

        this.start120HzEngine();
    }

    async initWakeLock() {
        const requestLock = async () => {
            try {
                if (typeof navigator !== "undefined" && navigator.wakeLock && typeof navigator.wakeLock.request === "function") {
                    this.wakeLockSentinel = await navigator.wakeLock.request("screen");
                }
            } catch (e) {}
        };
        requestLock();
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) {
                requestLock();
            }
        });
    }

    initSplashIntro() {
        const splashEl = document.getElementById("screen-splash-intro");
        if (!splashEl) {
            this.maybeShowFirstRunConsent();
            return;
        }
        const heroCanvas = document.getElementById("splashHeroCanvas");
        let splashAnimId = null;

        if (heroCanvas && window.Player) {
            const hCtx = heroCanvas.getContext("2d");
            const dummy = new window.Player(0, 0, this.getPlayerUpgrades());
            dummy.vx = 2.6;
            dummy.onGround = true;
            dummy.forceCustOverlay = true;
            const renderSplashHero = () => {
                if (splashEl.classList.contains("hidden")) return;
                hCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
                dummy.animTime += 0.14;
                hCtx.save();
                hCtx.translate(heroCanvas.width / 2, heroCanvas.height - 8);
                hCtx.scale(0.95, 0.95);
                dummy.x = -dummy.w / 2;
                dummy.y = -dummy.h;
                dummy.draw(hCtx);
                hCtx.restore();
                splashAnimId = requestAnimationFrame(renderSplashHero);
            };
            renderSplashHero();
        }

        const dismissSplash = () => {
            if (this._splashDismissed || splashEl.classList.contains("hidden")) return;
            this._splashDismissed = true;
            splashEl.style.transition = "opacity 0.35s ease";
            splashEl.style.opacity = "0";
            setTimeout(() => {
                splashEl.classList.add("hidden");
                splashEl.style.opacity = "";
                if (splashAnimId) cancelAnimationFrame(splashAnimId);
                const openedConsent = this.maybeShowFirstRunConsent();
                if (!openedConsent && window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
                    window.MarinextTvPad.scheduleStartupIntroCheck(900);
                }
            }, 350);
        };
        splashEl.addEventListener("click", dismissSplash);
        setTimeout(dismissSplash, 1450);
    }

    maybeShowFirstRunConsent() {
        try {
            if (this.state === "playing" || this.state === "paused") return false;
            const hasConsent = localStorage.getItem("marinext_privacy_consent_v1");
            if (hasConsent) return false;
            const fcModal = document.getElementById("screen-first-consent");
            if (!fcModal) return false;
            if (typeof window.applyMarinextExtendedUI === "function") {
                window.applyMarinextExtendedUI(this);
            }
            fcModal.classList.remove("hidden");
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
            return true;
        } catch (e) {
            return false;
        }
    }

    applyNativeDisplayMetricsFromBridge() {
        try {
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getDisplayMetricsJson === "function") {
                const raw = window.MarinextCloudBridge.getDisplayMetricsJson();
                if (raw) {
                    const parsed = JSON.parse(raw);
                    this.applyNativeDisplayMetrics(parsed);
                }
            }
        } catch (e) {}
    }

    applyNativeDisplayMetrics(metrics) {
        if (!metrics || typeof metrics !== "object") return;
        this._nativeDisplayMetrics = metrics;
        const ins = metrics.insets || {};
        const root = document.documentElement;
        if (root && root.style) {
            root.style.setProperty("--native-inset-top", `${Math.max(0, Math.round(Number(ins.top) || 0))}px`);
            root.style.setProperty("--native-inset-right", `${Math.max(0, Math.round(Number(ins.right) || 0))}px`);
            root.style.setProperty("--native-inset-bottom", `${Math.max(0, Math.round(Number(ins.bottom) || 0))}px`);
            root.style.setProperty("--native-inset-left", `${Math.max(0, Math.round(Number(ins.left) || 0))}px`);
        }
        if (Number(metrics.thermalStatus) > 0) {
            const st = Number(metrics.thermalStatus);
            this._thermalScaleMult = st >= 4 ? 0.68 : (st === 3 ? 0.76 : (st === 2 ? 0.88 : 1.0));
        }
    }

    getDefaultMainCameraY() {
        const extraH = Math.max(0, (this.viewH || 720) - 720);
        if (extraH <= 0) return 0;
        return -Math.round(extraH * 0.82);
    }

    getDefaultSubCameraY(sc = this.subChamber) {
        if (!sc) return this.getDefaultMainCameraY();
        const vh = this.viewH || 720;
        const extraH = Math.max(0, vh - 720);
        const phoneBase = Math.min(sc.y - 68, (sc.y + sc.h) - Math.min(vh, 720) + 44);
        return Math.max(sc.y - 340, phoneBase - Math.round(extraH * 0.50));
    }

    getCurrentLevelProgressPct() {
        const portalX = (this.portal && Number.isFinite(Number(this.portal.x))) ? Number(this.portal.x) : 3200;
        const rawPlayerX = this.player && Number.isFinite(Number(this.player.x)) ? Number(this.player.x) : 120;
        const overworldX = this.inSubChamber
            ? (this._maxOverworldX || (this.subChamber && this.subChamber.pipeIn ? Number(this.subChamber.pipeIn.x) : rawPlayerX))
            : Math.max(this._maxOverworldX || 120, rawPlayerX);
        const span = Math.max(400, portalX - 120);
        return Math.max(0, Math.min(100, Math.round(((overworldX - 120) / span) * 100)));
    }

    syncInputModeHUD(forcedMode) {
        const pill = document.getElementById("hud-input-pill");
        if (!pill) return;
        const tv = window.MarinextTV;
        const mode = forcedMode || (tv && tv.inputMode) || "touch";
        const isTv = this.isAndroidTvMode();
        const t = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
        pill.classList.remove("pill-relay", "pill-high-rtt");
        if (mode === "gamepad") {
            const swapped = !!(tv && typeof tv.isAbSwapped === "function" && tv.isAbSwapped());
            pill.textContent = swapped
                ? (t("hudGamepadBadgeSwapped") || "🎮 Oyun Kolu • B: Zıpla • X: Ateş")
                : (t("hudGamepadBadge") || "🎮 Oyun Kolu • A: Zıpla • X: Ateş");
            pill.classList.remove("hidden");
        } else if (mode === "phone_pad" || mode === "app_pad") {
            const pad = window.MarinextTvPad;
            const transport = pad && pad.hostTransport;
            const ms = pad && Number(pad.hostLatencyMs) > 0 ? Math.round(pad.hostLatencyMs) : 0;
            let suffix = "";
            if (transport === "webrtc_lan") {
                const lanLbl = t("hudPadLan") || "⚡ LAN";
                suffix = ms > 0 ? ` • ${lanLbl} ${ms}ms` : ` • ${lanLbl}`;
            } else if (transport === "firebase_relay") {
                const relayLbl = t("hudPadRelay") || "☁️ Relay";
                suffix = ms > 0 ? ` • ${relayLbl} ${ms}ms` : ` • ${relayLbl}`;
                pill.classList.add("pill-relay");
            }
            if (ms >= 180) {
                pill.classList.add("pill-high-rtt");
            }
            pill.textContent = (t("hudPhonePadBadge") || "📱 Telefon Kumandası • A: Zıpla • OK: Ateş") + suffix;
            pill.classList.remove("hidden");
        } else if (isTv && mode === "tv_remote") {
            if (tv && tv._remoteTransport === "tv_ir_pulse") {
                pill.textContent = t("hudTvIrBadge") || "📺 IR Kumanda Destekli • ◀▶ Koş • ▲ Zıpla • OK Ateş";
            } else {
                pill.textContent = t("hudTvRemoteBadge") || "📺 ◀▶ Koş • ▲ Zıpla • OK Ateş";
            }
            pill.classList.remove("hidden");
        } else if (!isTv && mode === "keyboard") {
            pill.textContent = t("hudKeyboardBadge") || "⌨️ Klavye • Space: Zıpla • F: Ateş";
            pill.classList.remove("hidden");
        } else {
            pill.classList.add("hidden");
        }
    }

    resizeCanvas() {
        if (!this.canvas) return;
        try {
            window.scrollTo(0, 0);
            if (document.documentElement) {
                document.documentElement.scrollLeft = 0;
                document.documentElement.scrollTop = 0;
            }
            if (document.body) {
                document.body.scrollLeft = 0;
                document.body.scrollTop = 0;
            }
        } catch (e) {}
        const vv = window.visualViewport;
        const vpW = Math.max(240, (vv && vv.width ? Math.round(vv.width) : 0) || window.innerWidth || (document.documentElement ? document.documentElement.clientWidth : 1280));
        const vpH = Math.max(240, (vv && vv.height ? Math.round(vv.height) : 0) || window.innerHeight || (document.documentElement ? document.documentElement.clientHeight : 720));
        const screenRatio = vpW / Math.max(1, vpH);
        const isTv = this.isAndroidTvMode();
        const dm = this._nativeDisplayMetrics || {};
        const hingeTopCss = Math.round(vpH * (Number(dm.hingeTopRatio) || 0));
        const hingeBottomCss = Math.round(vpH * (Number(dm.hingeBottomRatio) || 0));
        const isTabletop = !isTv && Boolean(dm.isTabletopMode) && hingeTopCss >= 180 && (vpH - hingeBottomCss) >= 160;

        let targetW = 1280;
        let targetH = 720;
        let stageW = vpW;
        let stageH = vpH;
        let styledLetterbox = false;

        if (isTabletop) {
            styledLetterbox = false;
            stageW = vpW;
            stageH = hingeTopCss;
            const topRatio = stageW / Math.max(1, stageH);
            if (topRatio >= 16 / 9) {
                targetH = 720;
                targetW = Math.max(1280, Math.min(2050, Math.round(720 * topRatio)));
            } else {
                targetW = 1280;
                targetH = Math.round(1280 / Math.max(0.88, topRatio));
            }
            const root = document.documentElement;
            if (root && root.style) {
                root.style.setProperty("--tabletop-hinge-top", `${hingeTopCss}px`);
                root.style.setProperty("--tabletop-hinge-bottom", `${hingeBottomCss}px`);
                root.style.setProperty("--tabletop-deck-h", `${Math.max(160, vpH - hingeBottomCss)}px`);
            }
        } else if (screenRatio >= 16 / 9) {
            // Mode A: Wide Landscape (16:9, 19.5:9, 20:9, 21:9, ultra-wide desktop)
            targetH = 720;
            targetW = Math.max(1280, Math.min(2050, Math.round(720 * screenRatio)));
        } else if (screenRatio >= 0.88) {
            // Mode B: Tablets & Unfolded Foldables Full-Screen Anchor Ratios (16:10, 3:2, 4:3, 6:5, 10:9, 1:1, 9:10)
            if (screenRatio >= 4 / 3) {
                targetW = 1280;
                targetH = Math.round(1280 / screenRatio);
            } else {
                const tInterp = Math.max(0, Math.min(1, (screenRatio - 0.88) / ((4 / 3) - 0.88)));
                targetW = Math.round(1080 + tInterp * 200);
                targetH = Math.round(targetW / screenRatio);
            }
        } else {
            // Mode C: Rotated 3:4 Foldable Inner Displays, 10:16 Portrait Tablets & Narrow Split-Screen (Styled Cyber Letterboxing)
            styledLetterbox = true;
            const letterboxRatio = (vpH / Math.max(1, vpW) >= 1.55) ? (10 / 9) : (4 / 3);
            const topPad = Math.max(58, Math.min(116, Math.round(vpH * 0.13)));
            const botPad = isTv ? 42 : Math.max(118, Math.min(220, Math.round(vpH * 0.24)));
            const availH = Math.max(200, vpH - topPad - botPad);
            stageW = vpW;
            stageH = Math.round(stageW / letterboxRatio);
            if (stageH > availH) {
                stageH = availH;
                stageW = Math.min(vpW, Math.round(stageH * letterboxRatio));
            }
            targetW = 1280;
            targetH = Math.round(1280 * (stageH / Math.max(1, stageW)));
        }

        this.viewW = targetW;
        this.viewH = targetH;
        this._styledLetterboxActive = styledLetterbox;
        if (this.canvas.style) {
            this.canvas.style.width = `${stageW}px`;
            this.canvas.style.height = `${stageH}px`;
        }

        if (document.body) {
            document.body.classList.toggle("marinext-tabletop-mode", isTabletop);
            document.body.classList.toggle("marinext-styled-letterbox", styledLetterbox);
            const unfoldedFoldable = !isTv && !isTabletop && vpW >= 560 && vpH >= 560 && screenRatio >= 0.85 && screenRatio <= 1.50;
            document.body.classList.toggle("marinext-foldable-unfolded", unfoldedFoldable);
            document.body.classList.toggle("marinext-compact-split", !isTv && (vpW < 560 || stageH < 430));
        }

        const maxPxCfg = (this.perfConfig && this.perfConfig.maxPixels) || 1250000;
        const thermalMult = Math.max(0.65, Math.min(1, Number(this._thermalScaleMult) || 1));
        const dpr = (typeof window !== "undefined" && Number(window.devicePixelRatio)) || 1;
        const clampedDpr = Math.min(2.2, Math.max(1, dpr));
        const coverStepMaxPx = Math.max(360000, Math.round(stageW * stageH * clampedDpr * clampedDpr));
        const maxPx = Math.round(Math.min(maxPxCfg, coverStepMaxPx) * thermalMult * thermalMult);
        const rawRs = (this.renderScale || 1) * thermalMult;
        const budgetRs = Math.sqrt(maxPx / Math.max(1, targetW * targetH));
        this._lastBudgetRs = budgetRs;
        const effRs = Math.max(0.55, Math.min(rawRs, budgetRs));
        this._effectiveRenderScale = effRs;
        const pxW = Math.max(480, Math.round(targetW * effRs));
        const pxH = Math.max(360, Math.round(targetH * effRs));

        const resizeSig = `${vpW}x${vpH}_${pxW}x${pxH}_${styledLetterbox ? 1 : 0}_${isTabletop ? hingeTopCss : 0}`;
        const dimChanged = (this.canvas.width !== pxW || this.canvas.height !== pxH);
        if (!dimChanged && this._lastResizeSig === resizeSig) {
            return;
        }
        this._lastResizeSig = resizeSig;

        if (dimChanged) {
            this.canvas.width = pxW;
            this.canvas.height = pxH;
            if (this.bgSpores) {
                for (const sp of this.bgSpores) {
                    if (sp.x > targetW) sp.x = Math.random() * targetW;
                    if (sp.y > targetH) sp.y = Math.random() * targetH;
                }
            }
        }
        this._cachedSafeTopThreshold = null;
        this._bgSkyGradKey = "";
        this._mapBgDirty = true;
        this._lastFrozenDrawKey = "";
        const isRidingSub = Boolean(this.subChamber && (this.subChamber.rideState === "descending" || this.subChamber.rideState === "ascending"));
        if (this.player && this.camera && !isRidingSub) {
            const baseCamY = (this.inSubChamber && this.subChamber)
                ? this.getDefaultSubCameraY(this.subChamber)
                : this.getDefaultMainCameraY();
            if (this.state !== "playing") {
                this.camera.y = baseCamY;
                this.camera.prevY = baseCamY;
            } else if ((this.camera.y || 0) > baseCamY) {
                this.camera.y = baseCamY;
            }
        }
        if (dimChanged && this.state !== "playing") {
            try { this.draw(1); } catch (e) {}
        }
    }

    scheduleCanvasResize(delays = [60, 150, 260]) {
        if (Array.isArray(this._resizeTimers) && this._resizeTimers.length > 0) {
            for (const tid of this._resizeTimers) clearTimeout(tid);
        }
        this._resizeTimers = [];
        const steps = Array.isArray(delays) && delays.length > 0 ? delays : [150];
        for (const ms of steps) {
            const tid = setTimeout(() => {
                try {
                    this.applyNativeDisplayMetricsFromBridge();
                    this.resizeCanvas();
                    if (typeof this.ensureActiveStudioTabVisible === "function") {
                        this.ensureActiveStudioTabVisible();
                    }
                } catch (e) {}
            }, ms);
            this._resizeTimers.push(tid);
        }
    }

    initPerformanceEngine() {
        let hw = {
            isTv: this.isAndroidTvMode(),
            totalRamMb: 0,
            isLowRam: false,
            cpuCores: (typeof navigator !== "undefined" && navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : 4,
            screenWidthPx: 1920,
            screenHeightPx: 1080,
            refreshRateHz: 60,
            gpuRenderer: ""
        };
        try {
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getDeviceHardwareProfile === "function") {
                const raw = window.MarinextCloudBridge.getDeviceHardwareProfile();
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && typeof parsed === "object") {
                        hw = Object.assign(hw, parsed);
                    }
                }
            } else if (typeof navigator !== "undefined" && navigator.deviceMemory) {
                hw.totalRamMb = Number(navigator.deviceMemory) * 1024;
            }
        } catch (e) {}

        // One-shot WebGL GPU name probe (immediately releases context so zero GPU memory stays allocated)
        try {
            const probeCanvas = document.createElement("canvas");
            probeCanvas.width = 2;
            probeCanvas.height = 2;
            const gl = probeCanvas.getContext("webgl") || probeCanvas.getContext("experimental-webgl");
            if (gl) {
                const dbg = gl.getExtension("WEBGL_debug_renderer_info");
                if (dbg) {
                    hw.gpuRenderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "");
                }
                const loseExt = gl.getExtension("WEBGL_lose_context");
                if (loseExt && typeof loseExt.loseContext === "function") {
                    loseExt.loseContext();
                }
            }
        } catch (e) {}

        this._hwProfile = hw;

        const ram = Number(hw.totalRamMb) || 0;
        const cores = Number(hw.cpuCores) || 4;
        const isTv = Boolean(hw.isTv || this.isAndroidTvMode());
        const isNative = this.isNativeAndroid();
        const lowGpuRe = /mali-4\d\d|mali-t[67]|mali-g31|powervr\s*ge8|adreno\s*(3|4|50\d)|img8322|vivante|swiftshader/i;
        const midGpuRe = /mali-g71|mali-g72|mali-g5[12]|mali-t8|adreno\s*5[1-4]\d|adreno\s*61\d|powervr/i;

        if ((ram > 0 && ram <= 2400) || hw.isLowRam || lowGpuRe.test(hw.gpuRenderer) || (isTv && cores <= 4 && ram > 0 && ram <= 3200)) {
            this.autoPerfTier = "lite";
        } else if (midGpuRe.test(hw.gpuRenderer) || (ram > 0 && ram < 5500) || isTv || (isNative && ram === 0)) {
            this.autoPerfTier = "balanced";
        } else {
            this.autoPerfTier = "ultra";
        }

        let savedMode = "auto";
        try {
            const rawMode = localStorage.getItem("marinext_quality_mode");
            if (rawMode === "auto" || rawMode === "lite" || rawMode === "balanced" || rawMode === "ultra") {
                savedMode = rawMode;
            }
        } catch (e) {}
        this.qualityMode = savedMode;
        this.applyPerformanceProfile(true);

        window.onMarinextLowMemory = () => {
            try {
                if (Array.isArray(this.particles) && this.particles.length > 16) {
                    this.particles.length = 16;
                }
                if (window.FloatingText && typeof window.FloatingText.clearCache === "function") {
                    window.FloatingText.clearCache();
                }
                if (typeof this.clearGoldCoinSprites === "function") {
                    this.clearGoldCoinSprites();
                }
                if (this.perfConfig && this.renderScale > this.perfConfig.minScale) {
                    this.renderScale = this.perfConfig.minScale;
                    this.resizeCanvas();
                }
            } catch (e) {}
        };
    }

    getNumericTargetFps() {
        if (this.targetFps === 30 || this.targetFps === 60 || this.targetFps === 120) {
            return this.targetFps;
        }
        const hz = (this._hwProfile && Number(this._hwProfile.refreshRateHz)) || 60;
        return Math.min(120, Math.max(60, Math.round(hz)));
    }

    clearGoldCoinSprites() {
        const cache = this._goldCoinSprites;
        if (!cache) return;
        for (const k of Object.keys(cache)) {
            const entry = cache[k];
            if (entry && entry.front) { entry.front.width = 0; entry.front.height = 0; }
            if (entry && entry.edge) { entry.edge.width = 0; entry.edge.height = 0; }
        }
        this._goldCoinSprites = null;
    }

    getGoldCoinSprites(allowShadowBlur) {
        if (typeof document === "undefined") return null;
        const glowKey = allowShadowBlur ? "glow" : "flat";
        if (this._goldCoinSprites && this._goldCoinSprites[glowKey]) {
            return this._goldCoinSprites[glowKey];
        }
        const blur = allowShadowBlur ? 10 : 0;
        const pad = allowShadowBlur ? 14 : 3;
        const radius = 11;
        const size = (radius + pad) * 2;
        const bake = (withStar) => {
            const c = document.createElement("canvas");
            c.width = size;
            c.height = size;
            const sctx = c.getContext("2d");
            if (!sctx) return null;
            const cx = size / 2;
            const cy = size / 2;
            if (allowShadowBlur) {
                sctx.shadowColor = "#ffd166";
                sctx.shadowBlur = blur;
            }
            sctx.fillStyle = "#f59e0b";
            sctx.strokeStyle = "#fff3b0";
            sctx.lineWidth = 1.6;
            sctx.beginPath();
            sctx.arc(cx, cy, radius, 0, Math.PI * 2);
            sctx.fill();
            sctx.stroke();

            sctx.shadowBlur = 0;
            sctx.fillStyle = "#ffd166";
            sctx.beginPath();
            sctx.arc(cx, cy, 7.8, 0, Math.PI * 2);
            sctx.fill();

            if (withStar) {
                sctx.font = "bold 9px sans-serif";
                sctx.textAlign = "center";
                sctx.textBaseline = "middle";
                sctx.fillStyle = "#9a5b00";
                sctx.fillText("★", cx, cy + 0.5);
            }
            return c;
        };
        if (!this._goldCoinSprites) this._goldCoinSprites = {};
        const built = { front: bake(true), edge: bake(false), size };
        this._goldCoinSprites[glowKey] = built;
        return built;
    }

    applyPerformanceProfile(resetScale = true) {
        const mode = (this.qualityMode === "lite" || this.qualityMode === "balanced" || this.qualityMode === "ultra")
            ? this.qualityMode
            : "auto";
        const eff = mode === "auto" ? (this.autoPerfTier || "balanced") : mode;
        const isTv = this.isAndroidTvMode();
        const isNative = this.isNativeAndroid();

        let cfg;
        if (eff === "lite") {
            cfg = {
                tier: "lite",
                baseScale: isTv ? 0.72 : 0.90,
                minScale: isTv ? 0.60 : 0.65,
                maxScale: isTv ? 0.78 : 1.05,
                maxPixels: isTv ? 480000 : 880000,
                allowShadowBlur: false,
                shadowCap: 0,
                fastTiles: true,
                fastGradients: true,
                maxParticles: isTv ? 16 : 24,
                bgSporesCount: isTv ? 6 : 12
            };
        } else if (eff === "balanced") {
            cfg = {
                tier: "balanced",
                baseScale: isTv ? 0.88 : 0.96,
                minScale: 0.68,
                maxScale: isTv ? 1.0 : 1.2,
                maxPixels: isTv ? 920000 : 1120000,
                allowShadowBlur: false,
                shadowCap: 0,
                fastTiles: true,
                fastGradients: true,
                maxParticles: isTv ? 28 : 36,
                bgSporesCount: isTv ? 14 : 20
            };
        } else {
            const dpr = (typeof window !== "undefined" && Number(window.devicePixelRatio)) || 1;
            cfg = {
                tier: "ultra",
                baseScale: isNative ? 1.35 : Math.min(1.6, Math.max(1.25, dpr)),
                minScale: 0.95,
                maxScale: isNative ? 1.5 : 1.75,
                maxPixels: isNative ? 2080000 : 3000000,
                allowShadowBlur: true,
                shadowCap: isNative ? 8 : 0,
                fastTiles: false,
                fastGradients: false,
                maxParticles: 72,
                bgSporesCount: 38
            };
        }
        this.perfConfig = cfg;

        if (resetScale) {
            this.renderScale = cfg.baseScale;
        } else {
            this.renderScale = Math.max(cfg.minScale, Math.min(cfg.maxScale, this.renderScale || cfg.baseScale));
        }

        const applyBodyPerfClasses = () => {
            if (!document.body) return;
            document.body.classList.toggle("perf-lite", eff === "lite");
            document.body.classList.toggle("perf-balanced", eff === "balanced");
            document.body.classList.toggle("perf-ultra", eff === "ultra");
        };
        applyBodyPerfClasses();
        if (!document.body) {
            document.addEventListener("DOMContentLoaded", applyBodyPerfClasses, { once: true });
        }

        this._perfLowSamples = 0;
        this._perfHighSamples = 0;
        this._perfTierLowSamples = 0;
        this._bgSkyGrad = null;
        this._bgSkyGradKey = "";
        this._mapBgDirty = true;
        this._lastFrozenDrawKey = "";
    }

    getQualityModeLabel() {
        const mode = this.qualityMode || "auto";
        const eff = (this.perfConfig && this.perfConfig.tier) || this.autoPerfTier || "balanced";
        const cat = (window.MARINEXT_QUALITY_I18N && (window.MARINEXT_QUALITY_I18N[this.lang] || window.MARINEXT_QUALITY_I18N.en))
            || { autoTag: "OTOMATİK", lite: "PERFORMANS 🚀", balanced: "DENGELİ ✨", ultra: "YÜKSEK 💎", short: { lite: "Performans", balanced: "Dengeli", ultra: "Yüksek" } };
        if (mode === "auto") {
            const shortEff = (cat.short && cat.short[eff]) || eff.toUpperCase();
            return `${cat.autoTag} (${shortEff}) ↻`;
        }
        return `${cat[mode] || mode.toUpperCase()} ↻`;
    }

    installCanvasPerfInterceptor(ctx) {
        if (!ctx || ctx._marinextShadowWrapped) return;
        try {
            const proto = CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
            const desc = proto ? Object.getOwnPropertyDescriptor(proto, "shadowBlur") : null;
            if (!desc || typeof desc.set !== "function" || typeof desc.get !== "function") return;
            const self = this;
            Object.defineProperty(ctx, "shadowBlur", {
                configurable: true,
                get() {
                    return desc.get.call(this);
                },
                set(val) {
                    const cfg = self.perfConfig;
                    if (cfg && !cfg.allowShadowBlur) {
                        desc.set.call(this, 0);
                        return;
                    }
                    const cap = cfg && cfg.shadowCap > 0 ? cfg.shadowCap : 0;
                    const v = Number(val) || 0;
                    desc.set.call(this, cap > 0 && v > cap ? cap : v);
                }
            });
            ctx._marinextShadowWrapped = true;
        } catch (e) {}
    }

    invalidateSafeTopCache() {
        this._cachedSafeTopThreshold = null;
    }

    getSafeTopCameraThreshold() {
        if (this._cachedSafeTopThreshold !== null) {
            return this._cachedSafeTopThreshold;
        }
        const ch = this.viewH || 720;
        let hudLogicalH = ch * 0.24;
        let hudMeasured = false;
        try {
            const hudEl = document.getElementById("hud");
            if (hudEl && !hudEl.classList.contains("hidden") && this.canvas) {
                const cRect = this.canvas.getBoundingClientRect();
                if (cRect && cRect.height > 40) {
                    let maxHudBottom = cRect.top + cRect.height * 0.18;
                    const kids = hudEl.querySelectorAll(".hud-left, .hud-center, .hud-right");
                    kids.forEach((el) => {
                        const r = el.getBoundingClientRect();
                        if (r && r.height > 0 && r.bottom > maxHudBottom) maxHudBottom = r.bottom;
                    });
                    const hudPx = Math.max(0, maxHudBottom - cRect.top);
                    hudLogicalH = hudPx * (ch / cRect.height);
                    hudMeasured = true;
                }
            }
        } catch (e) {}
        const result = Math.min(ch * 0.52, Math.max(ch * 0.40, hudLogicalH + 96));
        if (hudMeasured) {
            this._cachedSafeTopThreshold = result;
        }
        return result;
    }

    detectDeviceLanguage() {
        const supported = ["tr", "ru", "en", "it", "es", "fr", "ko", "zh", "ja"];
        const candidates = [];
        if (typeof navigator !== "undefined") {
            if (Array.isArray(navigator.languages)) {
                candidates.push(...navigator.languages);
            }
            if (navigator.language) candidates.push(navigator.language);
            if (navigator.userLanguage) candidates.push(navigator.userLanguage);
            if (navigator.systemLanguage) candidates.push(navigator.systemLanguage);
        }
        try {
            const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale;
            if (intlLocale) candidates.push(intlLocale);
        } catch (e) {
            // Ignore Intl errors
        }

        for (const raw of candidates) {
            if (!raw || typeof raw !== "string") continue;
            const prefix = raw.trim().toLowerCase().slice(0, 2);
            if (supported.includes(prefix)) {
                return prefix;
            }
            if (prefix === "az" || prefix === "tk") return "tr";
            if (prefix === "uk" || prefix === "be" || prefix === "kk") return "ru";
            if (prefix === "pt") return "es";
        }
        return "en";
    }

    resetAllProgressToFactoryDefault() {
        this.unlockedLevels = 1;
        this.selectedLevel = 0;
        this.selectedWorldFilter = 0;
        this.starsPerLevel = Array(100).fill(0);
        this.unlockedTrollLevels = 1;
        this.selectedTrollLevel = 0;
        this.selectedTrollTierFilter = 0;
        this.starsPerTrollLevel = Array(50).fill(0);
        this.isAct2Mode = false;
        this.act2Unlocked = false;
        this.act2CelebrationClaimed = false;
        this._pendingLevel100VictoryModal = false;
        this._celFromLevel100Victory = false;
        this._act2CelAnimId = null;
        this.unlockedAct2Levels = 1;
        this.selectedAct2Level = 0;
        this.selectedAct2WorldFilter = 0;
        this.starsPerAct2Level = Array(50).fill(0);
        this.act2UnlockedAbilities = { dash: false, slam: false, timeSlow: false, companionDrone: false };
        this.act2RelicsOpened = {};
        this._devAct2Override = false;
        this.walletCoins = 10;
        this.walletEmeralds = 8;
        this.walletGoldCoins = 40;
        this.economyVersion = CURRENT_ECONOMY_VERSION;
        this.claimedMilestones = [];
        this.collectedGoldCoins = 0;
        this.totalCampaignScore = 0;
        this.bestSpeedrunMs = 0;
        this.claimedLbLeagues = [];
        this.savedCheckpoint = null;
        this.activeCheckpoint = null;
        this.checkpointFreeReviveUsed = false;
        this.levelTimeLimitSec = 0;
        this.levelTimeLeftSec = 0;
        this.timeExtensionsUsed = 0;
        this._isTimeExpiredModal = false;
        this._lastTimerWarnSec = -1;
        this._bossPowerUpDamageMult = 1;
        this.inSubChamber = false;
        this.subChamber = null;
        this.ownedCharacters = ["default"];
        this.equippedHeroChar = "default";
        this.ownedItems = [
            "skin_cyan",
            "helmet_crest",
            "gear_katana",
            "visor_slit",
            "aura_none",
            "cape_pink"
        ];
        this.disabledUpgrades = [];
        this.enabledVipUpgrades = [];
        this.enabledVipMk2 = [];
        this.equippedSkin = "cyan";
        this.equippedHelmet = "crest";
        this.equippedBackGear = "katana";
        this.equippedVisor = "slit";
        this.equippedAura = "none";
        this.equippedCape = "#ff2a85";
        if (this.charPreviewDummy) {
            this.charPreviewDummy.heroCharId = "default";
            this.charPreviewDummy.skinId = "cyan";
            this.charPreviewDummy.helmetId = "crest";
            this.charPreviewDummy.backGearId = "katana";
            this.charPreviewDummy.visorId = "slit";
            this.charPreviewDummy.auraId = "none";
            this.charPreviewDummy.capeColor = "#ff2a85";
        }
        if (this.previewDummy) {
            this.previewDummy.heroCharId = "default";
            this.previewDummy.skinId = "cyan";
            this.previewDummy.helmetId = "crest";
            this.previewDummy.backGearId = "katana";
            this.previewDummy.visorId = "slit";
            this.previewDummy.auraId = "none";
            this.previewDummy.capeColor = "#ff2a85";
        }
    }

    loadProgress() {
        this.setupCloudBridgeCallbacks();
        try {
            // Season 1 Full Clean Launch Reset (v5): Reset ALL test users' level progression, characters, costumes, shop upgrades, and wallets!
            if (localStorage.getItem("marinext2100_clean_reset_v5") !== "1") {
                localStorage.removeItem("shadow_jumper_save_v3");
                localStorage.removeItem("shadow_jumper_save_v2");
                localStorage.removeItem("shadow_jumper_save_v1");
                localStorage.removeItem("marinext2100_save_v4_season1");
                localStorage.removeItem("marinext2100_save_v5_season1");
                localStorage.removeItem("marinext2100_lb_cache_v4");
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.clearLocalBackup === "function") {
                    try {
                        window.MarinextCloudBridge.clearLocalBackup();
                    } catch (e) {}
                }
                this.resetAllProgressToFactoryDefault();
                localStorage.setItem("marinext2100_clean_reset_v5", "1");
                this.saveProgress(true);
                return;
            }

            try {
                if (localStorage.getItem("marinext_dev_act2_sanitized_v55") !== "1") {
                    localStorage.setItem("marinext_dev_act2_test", "0");
                    localStorage.removeItem("marinext_dev_act2_backup_v1");
                    localStorage.setItem("marinext_dev_act2_sanitized_v55", "1");
                }
            } catch (e) {}

            try {
                localStorage.removeItem("marinext2100_lb_cache_v5");
                localStorage.removeItem("marinext2100_lb_cache_v6");
            } catch (e) {}
            const cachedLb = localStorage.getItem(this.getLeaderboardCacheKey());
            if (cachedLb) {
                try {
                    const parsedLb = JSON.parse(cachedLb);
                    if (Array.isArray(parsedLb)) this.cloudLeaderboardEntries = parsedLb;
                } catch (e) {}
            }

            let localObj = null;
            const raw = localStorage.getItem("marinext2100_save_v5_season1");
            if (raw) {
                try {
                    const parsed = JSON.parse(raw);
                    if (parsed && Number(parsed.schemaVersion) === 5) {
                        localObj = parsed;
                    }
                } catch (e) {}
            }
            let nativeObj = null;
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.loadLocalBackup === "function") {
                try {
                    const nativeRaw = window.MarinextCloudBridge.loadLocalBackup();
                    if (nativeRaw && nativeRaw.length > 2) {
                        const parsedNative = JSON.parse(nativeRaw);
                        if (parsedNative && Number(parsedNative.schemaVersion) === 5) {
                            nativeObj = parsedNative;
                        }
                    }
                } catch (e) {}
            }
            const data = this.mergeCloudSaveObjects(localObj, nativeObj);
            if (data) {
                this.applySaveDataObject(data);
                if (this._needsHealedCloudResync) {
                    this._needsHealedCloudResync = false;
                    this.saveProgress(true);
                    setTimeout(() => this.syncLeaderboardToPlayGames(), 5800);
                }
            } else {
                try {
                    this._devAct2Override = localStorage.getItem("marinext_dev_act2_test") === "1";
                } catch (e) {}
            }
        } catch (e) {
            // Ignore storage errors
        }
    }

    sanitizeProgressIntegrity(obj) {
        if (!obj || typeof obj !== "object") return false;
        let healed = false;

        const rawS1 = Array.isArray(obj.starsPerLevel) ? obj.starsPerLevel : [];
        const stars1 = Array.from({ length: 100 }, (_, i) => Math.max(0, Math.min(3, Number(rawS1[i]) || 0)));
        const rawS2 = Array.isArray(obj.starsPerAct2Level) ? obj.starsPerAct2Level : [];
        const stars2 = Array.from({ length: 50 }, (_, i) => Math.max(0, Math.min(3, Number(rawS2[i]) || 0)));

        // Heal fake Level 100 star stamped by pre-v1.5.4 non-sandboxed Öte Evren Test button
        const starredBefore100 = stars1.slice(0, 99).filter((s) => s > 0).length;
        if (stars1[99] > 0 && stars1[98] === 0 && starredBefore100 < 95) {
            stars1[99] = 0;
            healed = true;
        }

        // Heal inflated Campaign unlock count
        let highestStarredAct1Idx = -1;
        for (let i = 0; i < 100; i++) {
            if (stars1[i] > 0) highestStarredAct1Idx = i;
        }
        const trueUnlockedAct1 = Math.max(1, Math.min(100, highestStarredAct1Idx + 2));
        if ((Number(obj.unlockedLevels) || 1) > trueUnlockedAct1) {
            obj.unlockedLevels = trueUnlockedAct1;
            healed = true;
        } else {
            obj.unlockedLevels = Math.max(1, Math.min(100, Number(obj.unlockedLevels) || 1));
        }

        // Heal inflated Act II unlock state & contiguous progression
        const trueAct2Unlocked = stars1[99] > 0;
        if (Boolean(obj.act2Unlocked) !== trueAct2Unlocked) {
            obj.act2Unlocked = trueAct2Unlocked;
            healed = true;
        }

        let contiguousAct2 = 0;
        for (let i = 0; i < 50; i++) {
            if (stars2[i] > 0) {
                contiguousAct2 = i + 1;
            } else {
                break;
            }
        }

        if (!trueAct2Unlocked) {
            if ((Number(obj.unlockedAct2Levels) || 1) !== 1 || obj.act2CelebrationClaimed || stars2.some((s) => s > 0)) {
                healed = true;
            }
            obj.unlockedAct2Levels = 1;
            obj.act2CelebrationClaimed = false;
            for (let i = 0; i < 50; i++) stars2[i] = 0;
        } else {
            const trueUnlockedAct2 = Math.max(1, Math.min(50, contiguousAct2 + 1));
            if ((Number(obj.unlockedAct2Levels) || 1) > trueUnlockedAct2) {
                obj.unlockedAct2Levels = trueUnlockedAct2;
                healed = true;
            } else {
                obj.unlockedAct2Levels = Math.max(1, Math.min(50, Number(obj.unlockedAct2Levels) || 1));
            }
            // Clear any non-contiguous phantom Act II stars stamped during old test jumps
            for (let j = contiguousAct2; j < 50; j++) {
                if (stars2[j] > 0) {
                    stars2[j] = 0;
                    healed = true;
                }
            }
        }

        obj.starsPerLevel = stars1;
        obj.starsPerAct2Level = stars2;

        // Recompute Act II abilities strictly from healed progression
        const nextAbilities = {
            dash: Boolean(trueAct2Unlocked),
            slam: Boolean(trueAct2Unlocked && (obj.unlockedAct2Levels >= 11 || stars2[9] > 0)),
            timeSlow: Boolean(trueAct2Unlocked && (obj.unlockedAct2Levels >= 21 || stars2[19] > 0)),
            companionDrone: Boolean(trueAct2Unlocked && (obj.unlockedAct2Levels >= 31 || stars2[29] > 0))
        };
        obj.act2UnlockedAbilities = nextAbilities;

        // Clamp resume pointers to genuine bounds
        const maxCampSel = Math.max(0, obj.unlockedLevels - 1);
        if (!Number.isFinite(Number(obj.lastSelectedLevel)) || Number(obj.lastSelectedLevel) > maxCampSel || Number(obj.lastSelectedLevel) < 0) {
            if (Number.isFinite(Number(obj.lastSelectedLevel))) healed = true;
            obj.lastSelectedLevel = maxCampSel;
        }
        const maxAct2Sel = Math.max(0, obj.unlockedAct2Levels - 1);
        if (!Number.isFinite(Number(obj.lastSelectedAct2Level)) || Number(obj.lastSelectedAct2Level) > maxAct2Sel || Number(obj.lastSelectedAct2Level) < 0) {
            if (Number.isFinite(Number(obj.lastSelectedAct2Level))) healed = true;
            obj.lastSelectedAct2Level = maxAct2Sel;
        }
        if (!trueAct2Unlocked && obj.lastActiveMode === "act2") {
            obj.lastActiveMode = "campaign";
            healed = true;
        }

        return healed;
    }

    applySaveDataObject(data, opts = {}) {
        if (!data || typeof data !== "object" || Number(data.schemaVersion) !== 5) return;
        const didHeal = this.sanitizeProgressIntegrity(data);
        if (didHeal) {
            this._needsHealedCloudResync = true;
        }
        this.unlockedLevels = Math.max(1, Math.min(100, Number(data.unlockedLevels) || 1));
        this.selectedLevel = Math.max(0, Math.min(99, this.unlockedLevels - 1));
        if (this.selectedWorldFilter >= 0) {
            this.selectedWorldFilter = Math.min(9, Math.floor(this.selectedLevel / 10));
        }
        const loadedStars = Array.isArray(data.starsPerLevel) ? data.starsPerLevel : [];
        this.starsPerLevel = Array.from({ length: 100 }, (_, i) => Math.max(0, Math.min(3, Number(loadedStars[i]) || 0)));
        const defaultItems = ["skin_cyan", "helmet_crest", "gear_katana", "visor_slit", "aura_none", "cape_pink"];
        const incomingEconVer = Number(data.economyVersion) || 1;
        this.act2Unlocked = Boolean(data.act2Unlocked);
        this.act2CelebrationClaimed = Boolean(data.act2CelebrationClaimed);
        this.unlockedAct2Levels = Math.max(1, Math.min(50, Number(data.unlockedAct2Levels) || 1));

        if (incomingEconVer < CURRENT_ECONOMY_VERSION) {
            // Clean Economy v2 migration: preserve progression/stars/entitlements/profile, reset old trivial unlocks
            this.economyVersion = CURRENT_ECONOMY_VERSION;
            this.walletCoins = 10;
            this.walletEmeralds = 8;
            this.walletGoldCoins = 40;
            this.ownedCharacters = ["default"];
            this.equippedHeroChar = "default";
            this.ownedItems = [...defaultItems];
            this.disabledUpgrades = [];
            this.enabledVipUpgrades = [];
            this.enabledVipMk2 = [];
            this.equippedSkin = "cyan";
            this.equippedHelmet = "crest";
            this.equippedBackGear = "katana";
            this.equippedVisor = "slit";
            this.equippedAura = "none";
            this.equippedCape = "#ff2a85";
            const maxClearedAll = this.getHighestClearedGlobalLevel();
            this.claimedMilestones = TOURNAMENT_MILESTONES
                .filter((m) => m.level <= maxClearedAll)
                .map((m) => m.id);
            this._needsHealedCloudResync = true;
        } else {
            this.economyVersion = incomingEconVer;
            this.walletCoins = Math.max(0, Number(data.walletCoins ?? 10));
            this.walletEmeralds = Math.max(0, Number(data.walletEmeralds ?? 8));
            this.walletGoldCoins = Math.max(0, Number(data.walletGoldCoins ?? 40));
            this.ownedCharacters = Array.isArray(data.ownedCharacters) && data.ownedCharacters.length > 0
                ? Array.from(new Set(["default", ...data.ownedCharacters]))
                : ["default"];
            this.equippedHeroChar = data.equippedHeroChar || "default";
            this.ownedItems = Array.isArray(data.ownedItems) && data.ownedItems.length > 0
                ? Array.from(new Set([...defaultItems, ...data.ownedItems]))
                : [...defaultItems];
            this.disabledUpgrades = Array.isArray(data.disabledUpgrades) ? Array.from(new Set(data.disabledUpgrades)) : [];
            this.enabledVipUpgrades = Array.isArray(data.enabledVipUpgrades) ? Array.from(new Set(data.enabledVipUpgrades)) : [];
            this.enabledVipMk2 = Array.isArray(data.enabledVipMk2) ? Array.from(new Set(data.enabledVipMk2)) : [];
            this.equippedSkin = data.equippedSkin || "cyan";
            this.equippedHelmet = (typeof data.equippedHelmet === "string" && data.equippedHelmet.length) ? data.equippedHelmet : "crest";
            this.equippedBackGear = (typeof data.equippedBackGear === "string" && data.equippedBackGear.length) ? data.equippedBackGear : "katana";
            this.equippedVisor = (typeof data.equippedVisor === "string" && data.equippedVisor.length) ? data.equippedVisor : "slit";
            this.equippedAura = (typeof data.equippedAura === "string" && data.equippedAura.length) ? data.equippedAura : "none";
            this.equippedCape = (typeof data.equippedCape === "string" && data.equippedCape.length) ? data.equippedCape : "#ff2a85";
            this.claimedMilestones = Array.isArray(data.claimedMilestones) ? Array.from(new Set(data.claimedMilestones)) : [];
        }
        this.playerName = data.playerName || "Gölge Şövalye";
        this.selectedAvatarId = data.selectedAvatarId || "av_1";
        if (data.langManual === true && data.lang && LANG_DICT[data.lang]) {
            this.langAuto = false;
            this.lang = data.lang;
        } else {
            this.langAuto = true;
            this.lang = this.detectDeviceLanguage();
        }
        this.unlockedTrollLevels = Math.max(1, Math.min(50, Number(data.unlockedTrollLevels) || 1));
        this.selectedTrollLevel = Math.max(0, Math.min(49, this.unlockedTrollLevels - 1));
        if (this.selectedTrollTierFilter >= 0) {
            this.selectedTrollTierFilter = Math.min(4, Math.floor(this.selectedTrollLevel / 10));
        }
        const loadedTrollStars = Array.isArray(data.starsPerTrollLevel) ? data.starsPerTrollLevel : [];
        this.starsPerTrollLevel = Array.from({ length: 50 }, (_, i) => Math.max(0, Math.min(3, Number(loadedTrollStars[i]) || 0)));
        this.totalCampaignScore = Math.max(0, Number(data.totalCampaignScore) || 0);
        this.bestSpeedrunMs = Math.max(0, Number(data.bestSpeedrunMs) || 0);
        this.claimedLbLeagues = Array.isArray(data.claimedLbLeagues) ? data.claimedLbLeagues : [];
        this.vipDailySkipDate = typeof data.vipDailySkipDate === "string" ? data.vipDailySkipDate : "";
        this.vipDailySkipUsed = Math.max(0, Number(data.vipDailySkipUsed) || 0);
        this.vipDailySalaryDate = typeof data.vipDailySalaryDate === "string" ? data.vipDailySalaryDate : "";
        this.lifetimeBonusClaimed = Boolean(data.lifetimeBonusClaimed);
        this.starterPackBonusClaimed = Boolean(data.starterPackBonusClaimed);
        this.savedCheckpoint = (data.savedCheckpoint && typeof data.savedCheckpoint === "object") ? data.savedCheckpoint : null;
        this.act2Unlocked = Boolean(data.act2Unlocked);
        this.act2CelebrationClaimed = Boolean(data.act2CelebrationClaimed);
        this.unlockedAct2Levels = Math.max(1, Math.min(50, Number(data.unlockedAct2Levels) || 1));
        const loadedAct2Stars = Array.isArray(data.starsPerAct2Level) ? data.starsPerAct2Level : [];
        this.starsPerAct2Level = Array.from({ length: 50 }, (_, i) => Math.max(0, Math.min(3, Number(loadedAct2Stars[i]) || 0)));
        if (data.act2UnlockedAbilities && typeof data.act2UnlockedAbilities === "object") {
            this.act2UnlockedAbilities = {
                dash: Boolean(data.act2UnlockedAbilities.dash),
                slam: Boolean(data.act2UnlockedAbilities.slam),
                timeSlow: Boolean(data.act2UnlockedAbilities.timeSlow),
                companionDrone: Boolean(data.act2UnlockedAbilities.companionDrone)
            };
        }
        if (data.act2RelicsOpened && typeof data.act2RelicsOpened === "object") {
            this.act2RelicsOpened = { ...data.act2RelicsOpened };
        }
        try {
            this._devAct2Override = localStorage.getItem("marinext_dev_act2_test") === "1";
        } catch (e) {}
        this.syncAct2Milestones();
        if (this.sanitizeUnlockedInventory()) {
            this._needsHealedCloudResync = true;
        }

        const frontierCampIdx = Math.max(0, Math.min(99, (this.unlockedLevels || 1) - 1));
        const frontierAct2Idx = Math.max(0, Math.min(49, (this.unlockedAct2Levels || 1) - 1));
        if (!opts || !opts.preserveActiveSelection) {
            // Startup / map restore ALWAYS lands on the genuine highest unlocked frontier stage (Point #5)
            this.selectedLevel = frontierCampIdx;
            this.selectedAct2Level = frontierAct2Idx;
            if (this.act2Unlocked) {
                this.isAct2Mode = true;
                this.selectedAct2WorldFilter = Math.min(4, Math.floor(this.selectedAct2Level / 10));
                this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
            } else {
                this.isAct2Mode = false;
                this.selectedAct2WorldFilter = 0;
                this.selectedWorldFilter = Math.min(9, Math.floor(this.selectedLevel / 10));
            }
        } else {
            this.selectedLevel = Math.max(0, Math.min(frontierCampIdx, Number(this.selectedLevel) || 0));
            this.selectedAct2Level = Math.max(0, Math.min(frontierAct2Idx, Number(this.selectedAct2Level) || 0));
        }
        if (this.isAndroidTvMode() && !this.hasTvFullAccess()) {
            const tvLimitIdx = Math.max(0, this.getEffectiveTvFreeLevelLimit() - 1);
            this.selectedLevel = Math.min(this.selectedLevel, tvLimitIdx);
            this.isAct2Mode = false;
            this.selectedAct2WorldFilter = 0;
            this.selectedWorldFilter = Math.min(9, Math.floor(this.selectedLevel / 10));
        }
        this.syncAnalyticsUserProperties();
    }

    syncAnalyticsUserProperties() {
        if (!window.MarinextAnalytics || typeof window.MarinextAnalytics.setUserProperties !== "function") return;
        const ent = this.billingEntitlements || {};
        const vipTier = ent.tvVipLifetime
            ? "tv_vip_lifetime"
            : (ent.vipPassActive
                ? (ent.activeBasePlanId || "vip_pass")
                : (ent.removeAdsLifetime
                    ? "lifetime"
                    : (ent.tvFullUnlock
                        ? "tv_full_unlock"
                        : (this.hasStarterAdFreeActive() ? "starter_pack_7d" : "free"))));
        const ctrl = typeof window.MarinextAnalytics.getControllerContext === "function"
            ? window.MarinextAnalytics.getControllerContext()
            : null;
        const formFactor = (ctrl && ctrl.device_form_factor)
            || (typeof window.MarinextAnalytics.getDeviceFormFactor === "function"
                ? window.MarinextAnalytics.getDeviceFormFactor()
                : (this.isAndroidTvMode() ? "android_tv" : (this.isNativeAndroid() ? "mobile" : "web")));
        const inputMode = (ctrl && ctrl.tv_input_mode)
            || (window.MarinextTV && window.MarinextTV.inputMode)
            || (this.isAndroidTvMode() ? "tv_remote" : "touch");
        const tvAssistMode = (ctrl && ctrl.tv_assist_mode)
            || (formFactor === "android_tv" && (inputMode === "tv_remote" || inputMode === "dpad")
                ? ((window.MarinextTV && window.MarinextTV.tvRemoteAssistMode) || "smart_arc")
                : "off");
        const perfTier = (ctrl && ctrl.perf_tier) || (this.perfConfig && this.perfConfig.tier) || this.autoPerfTier || "balanced";
        const releaseTrack = (ctrl && ctrl.release_track) || this.getCurrentBuildTrack() || "production";
        window.MarinextAnalytics.setUserProperties({
            max_unlocked_level: String(this.unlockedLevels || 1),
            max_troll_level: String(this.unlockedTrollLevels || 1),
            max_act2_level: String(this.unlockedAct2Levels || 1),
            active_hero: String(this.equippedHeroChar || "default"),
            vip_tier: String(vipTier),
            release_track: String(releaseTrack),
            app_lang: String(this.lang || "en"),
            device_form_factor: String(formFactor),
            tv_input_mode: String(inputMode),
            tv_assist_mode: String(tvAssistMode),
            perf_tier: String(perfTier)
        });
    }

    mergeCloudSaveObjects(a, b) {
        const validA = a && typeof a === "object" && Number(a.schemaVersion) === 5 ? a : null;
        const validB = b && typeof b === "object" && Number(b.schemaVersion) === 5 ? b : null;
        if (!validA && !validB) return null;
        if (!validA) return validB;
        if (!validB) return validA;
        a = validA;
        b = validB;
        // If a reset was executed, do not let an older pre-reset cloud save resurrect wiped progress
        const lastReset = Number(localStorage.getItem("marinext2100_last_reset_time") || 0);
        if (lastReset > 0) {
            const timeA = Number(a.updatedAt) || 0;
            const timeB = Number(b.updatedAt) || 0;
            if (timeA < lastReset && timeB >= lastReset) return b;
            if (timeB < lastReset && timeA >= lastReset) return a;
        }

        const newer = (Number(b.updatedAt) || 0) >= (Number(a.updatedAt) || 0) ? b : a;
        const starsA = Array.isArray(a.starsPerLevel) ? a.starsPerLevel : [];
        const starsB = Array.isArray(b.starsPerLevel) ? b.starsPerLevel : [];
        const mergedStars = Array.from({ length: 100 }, (_, i) => Math.max(Number(starsA[i]) || 0, Number(starsB[i]) || 0));
        const trollA = Array.isArray(a.starsPerTrollLevel) ? a.starsPerTrollLevel : [];
        const trollB = Array.isArray(b.starsPerTrollLevel) ? b.starsPerTrollLevel : [];
        const mergedTrollStars = Array.from({ length: 50 }, (_, i) => Math.max(Number(trollA[i]) || 0, Number(trollB[i]) || 0));
        const act2A = Array.isArray(a.starsPerAct2Level) ? a.starsPerAct2Level : [];
        const act2B = Array.isArray(b.starsPerAct2Level) ? b.starsPerAct2Level : [];
        const mergedAct2Stars = Array.from({ length: 50 }, (_, i) => Math.max(Number(act2A[i]) || 0, Number(act2B[i]) || 0));
        const abA = (a.act2UnlockedAbilities && typeof a.act2UnlockedAbilities === "object") ? a.act2UnlockedAbilities : {};
        const abB = (b.act2UnlockedAbilities && typeof b.act2UnlockedAbilities === "object") ? b.act2UnlockedAbilities : {};
        const mergedAbilities = {
            dash: Boolean(abA.dash || abB.dash),
            slam: Boolean(abA.slam || abB.slam),
            timeSlow: Boolean(abA.timeSlow || abB.timeSlow),
            companionDrone: Boolean(abA.companionDrone || abB.companionDrone)
        };
        const mergedRelics = {
            ...(a.act2RelicsOpened && typeof a.act2RelicsOpened === "object" ? a.act2RelicsOpened : {}),
            ...(b.act2RelicsOpened && typeof b.act2RelicsOpened === "object" ? b.act2RelicsOpened : {})
        };
        const econA = Number(a.economyVersion) || 1;
        const econB = Number(b.economyVersion) || 1;
        const useV2FromA = econA >= CURRENT_ECONOMY_VERSION && econB < CURRENT_ECONOMY_VERSION;
        const useV2FromB = econB >= CURRENT_ECONOMY_VERSION && econA < CURRENT_ECONOMY_VERSION;
        const defaultStartItems = ["skin_cyan", "helmet_crest", "gear_katana", "visor_slit", "aura_none", "cape_pink"];
        let chars, items, mergedWalletCoins, mergedWalletEmeralds, mergedWalletGold, mergedMilestones, mergedEconVer;
        if (useV2FromA || useV2FromB) {
            const v2Src = useV2FromA ? a : b;
            mergedEconVer = Number(v2Src.economyVersion) || CURRENT_ECONOMY_VERSION;
            chars = Array.from(new Set(["default", ...(v2Src.ownedCharacters || [])]));
            items = Array.from(new Set([...defaultStartItems, ...(v2Src.ownedItems || [])]));
            mergedWalletCoins = Number(v2Src.walletCoins ?? 10);
            mergedWalletEmeralds = Number(v2Src.walletEmeralds ?? 8);
            mergedWalletGold = Number(v2Src.walletGoldCoins ?? 40);
            mergedMilestones = Array.isArray(v2Src.claimedMilestones) ? Array.from(new Set(v2Src.claimedMilestones)) : [];
        } else {
            mergedEconVer = Math.max(econA, econB, CURRENT_ECONOMY_VERSION);
            chars = Array.from(new Set(["default", ...(a.ownedCharacters || []), ...(b.ownedCharacters || [])]));
            items = Array.from(new Set([...defaultStartItems, ...(a.ownedItems || []), ...(b.ownedItems || [])]));
            mergedWalletCoins = Math.max(Number(a.walletCoins ?? 10), Number(b.walletCoins ?? 10));
            mergedWalletEmeralds = Math.max(Number(a.walletEmeralds ?? 8), Number(b.walletEmeralds ?? 8));
            mergedWalletGold = Math.max(Number(a.walletGoldCoins ?? 40), Number(b.walletGoldCoins ?? 40));
            mergedMilestones = Array.from(new Set([...(a.claimedMilestones || []), ...(b.claimedMilestones || [])]));
        }
        const speedA = Number(a.bestSpeedrunMs) || 0;
        const speedB = Number(b.bestSpeedrunMs) || 0;
        const mergedSpeed = (speedA > 0 && speedB > 0) ? Math.min(speedA, speedB) : Math.max(speedA, speedB);
        const claimedLeagues = Array.from(new Set([...(a.claimedLbLeagues || []), ...(b.claimedLbLeagues || [])]));
        const mergedObj = {
            ...newer,
            schemaVersion: 5,
            economyVersion: mergedEconVer,
            claimedMilestones: mergedMilestones,
            unlockedLevels: Math.max(Number(a.unlockedLevels) || 1, Number(b.unlockedLevels) || 1),
            starsPerLevel: mergedStars,
            unlockedTrollLevels: Math.max(Number(a.unlockedTrollLevels) || 1, Number(b.unlockedTrollLevels) || 1),
            starsPerTrollLevel: mergedTrollStars,
            act2Unlocked: Boolean(a.act2Unlocked || b.act2Unlocked),
            act2CelebrationClaimed: Boolean(a.act2CelebrationClaimed || b.act2CelebrationClaimed),
            unlockedAct2Levels: Math.max(Number(a.unlockedAct2Levels) || 1, Number(b.unlockedAct2Levels) || 1),
            starsPerAct2Level: mergedAct2Stars,
            act2UnlockedAbilities: mergedAbilities,
            act2RelicsOpened: mergedRelics,
            walletCoins: mergedWalletCoins,
            walletEmeralds: mergedWalletEmeralds,
            walletGoldCoins: mergedWalletGold,
            totalCampaignScore: Math.max(Number(a.totalCampaignScore) || 0, Number(b.totalCampaignScore) || 0),
            bestSpeedrunMs: mergedSpeed,
            claimedLbLeagues: claimedLeagues,
            ownedCharacters: chars,
            ownedItems: items,
            disabledUpgrades: Array.isArray(newer.disabledUpgrades) ? Array.from(new Set(newer.disabledUpgrades)) : [],
            enabledVipUpgrades: Array.isArray(newer.enabledVipUpgrades) ? Array.from(new Set(newer.enabledVipUpgrades)) : [],
            enabledVipMk2: Array.isArray(newer.enabledVipMk2) ? Array.from(new Set(newer.enabledVipMk2)) : [],
            lifetimeBonusClaimed: Boolean(a.lifetimeBonusClaimed || b.lifetimeBonusClaimed),
            starterPackBonusClaimed: Boolean(a.starterPackBonusClaimed || b.starterPackBonusClaimed),
            savedCheckpoint: newer.savedCheckpoint || a.savedCheckpoint || b.savedCheckpoint || null,
            lastActiveMode: newer.lastActiveMode || a.lastActiveMode || b.lastActiveMode || "",
            lastSelectedLevel: Number.isFinite(Number(newer.lastSelectedLevel)) ? Number(newer.lastSelectedLevel) : undefined,
            lastSelectedAct2Level: Number.isFinite(Number(newer.lastSelectedAct2Level)) ? Number(newer.lastSelectedAct2Level) : undefined,
            updatedAt: Math.max(Number(a.updatedAt) || 0, Number(b.updatedAt) || 0, Date.now())
        };
        this.sanitizeProgressIntegrity(mergedObj);
        return mergedObj;
    }

    buildSavePayloadObject() {
        const resumeMode = this._pendingResumeAfterVictoryMode || (this.isAct2Mode ? "act2" : "campaign");
        const resumeCamp = this._pendingResumeAfterVictoryMode === "campaign" && Number.isFinite(this._pendingResumeCampLevel)
            ? this._pendingResumeCampLevel
            : (this.selectedLevel || 0);
        const resumeAct2 = this._pendingResumeAfterVictoryMode === "act2" && Number.isFinite(this._pendingResumeAct2Level)
            ? this._pendingResumeAct2Level
            : (this.selectedAct2Level || 0);
        return {
            appId: "com.cgstudiohome.marinext2100",
            schemaVersion: 5,
            economyVersion: this.economyVersion || CURRENT_ECONOMY_VERSION,
            claimedMilestones: Array.isArray(this.claimedMilestones) ? this.claimedMilestones : [],
            updatedAt: Date.now(),
            unlockedLevels: this.unlockedLevels,
            starsPerLevel: this.starsPerLevel,
            act2Unlocked: Boolean(this.act2Unlocked),
            act2CelebrationClaimed: Boolean(this.act2CelebrationClaimed),
            unlockedAct2Levels: this.unlockedAct2Levels || 1,
            lastActiveMode: resumeMode,
            lastSelectedLevel: Math.max(0, Math.min(99, Number(resumeCamp) || 0)),
            lastSelectedAct2Level: Math.max(0, Math.min(49, Number(resumeAct2) || 0)),
            starsPerAct2Level: Array.isArray(this.starsPerAct2Level) ? this.starsPerAct2Level : Array(50).fill(0),
            act2UnlockedAbilities: this.act2UnlockedAbilities || { dash: false, slam: false, timeSlow: false, companionDrone: false },
            act2RelicsOpened: this.act2RelicsOpened || {},
            walletCoins: this.walletCoins,
            walletEmeralds: this.walletEmeralds,
            walletGoldCoins: this.walletGoldCoins,
            totalCampaignScore: this.totalCampaignScore || 0,
            bestSpeedrunMs: this.bestSpeedrunMs || 0,
            claimedLbLeagues: this.claimedLbLeagues || [],
            ownedCharacters: this.ownedCharacters,
            equippedHeroChar: this.equippedHeroChar,
            ownedItems: this.ownedItems,
            disabledUpgrades: Array.isArray(this.disabledUpgrades) ? this.disabledUpgrades : [],
            enabledVipUpgrades: Array.isArray(this.enabledVipUpgrades) ? this.enabledVipUpgrades : [],
            enabledVipMk2: Array.isArray(this.enabledVipMk2) ? this.enabledVipMk2 : [],
            equippedSkin: this.equippedSkin,
            equippedHelmet: this.equippedHelmet,
            equippedBackGear: this.equippedBackGear,
            equippedVisor: this.equippedVisor,
            equippedAura: this.equippedAura,
            equippedCape: this.equippedCape,
            playerName: this.playerName,
            selectedAvatarId: this.selectedAvatarId,
            lang: this.lang,
            langManual: !this.langAuto,
            unlockedTrollLevels: this.unlockedTrollLevels,
            starsPerTrollLevel: this.starsPerTrollLevel,
            savedCheckpoint: this.savedCheckpoint || null,
            vipDailySkipDate: this.vipDailySkipDate || "",
            vipDailySkipUsed: this.vipDailySkipUsed || 0,
            vipDailySalaryDate: this.vipDailySalaryDate || "",
            lifetimeBonusClaimed: Boolean(this.lifetimeBonusClaimed),
            starterPackBonusClaimed: Boolean(this.starterPackBonusClaimed),
            unlockedAchievements: Array.from(this.unlockedAchievements || [])
        };
    }

    saveProgress(pushCloudImmediate = false) {
        try {
            const payloadObj = this.buildSavePayloadObject();
            const jsonStr = JSON.stringify(payloadObj);
            localStorage.setItem("marinext2100_save_v5_season1", jsonStr);
            if (window.MarinextCloudBridge) {
                if (typeof window.MarinextCloudBridge.saveLocalBackup === "function") {
                    window.MarinextCloudBridge.saveLocalBackup(jsonStr);
                }
                if (pushCloudImmediate && typeof window.MarinextCloudBridge.saveCloudSnapshot === "function") {
                    const desc = `Marinext 2100 • Bölüm ${this.unlockedLevels}/100 • Coin ${this.walletGoldCoins}`;
                    window.MarinextCloudBridge.saveCloudSnapshot(jsonStr, desc);
                } else {
                    this.scheduleCloudSnapshotUpload(jsonStr);
                }
            }
            this.lastCloudSaveTime = Date.now();
            this.updateCloudStatusUI();
        } catch (e) {
            // Ignore storage errors
        }
    }

    scheduleCloudSnapshotUpload(jsonStr) {
        if (!window.MarinextCloudBridge || typeof window.MarinextCloudBridge.saveCloudSnapshot !== "function") return;
        if (this._cloudUploadTimer) clearTimeout(this._cloudUploadTimer);
        this._cloudUploadTimer = setTimeout(() => {
            try {
                const desc = `Marinext 2100 • Bölüm ${this.unlockedLevels}/100 • Coin ${this.walletGoldCoins}`;
                window.MarinextCloudBridge.saveCloudSnapshot(jsonStr, desc);
            } catch (e) {}
        }, 6000);
    }

    setupCloudBridgeCallbacks() {
        this.playGamesAuthed = false;
        this.playGamesPlayerName = "";
        this.playGamesPlayerId = "";
        this.lastCloudSaveTime = Date.now();

        window.onMarinextNativePause = () => {
            this.isAdPaused = true;
            this.resetInputs();
            if (window.sfx && typeof window.sfx.pauseForAd === "function") {
                window.sfx.pauseForAd();
            }
        };

        window.onMarinextNativeResume = () => {
            const wasOverlayFlow = Boolean(
                this._adActivityShowing ||
                this._adRequestInFlight ||
                this._interstitialInFlight ||
                this._billingFlowActive ||
                this._externalUiActive
            );
            if (!this._adActivityShowing || (!this._adRequestInFlight && !this._interstitialInFlight)) {
                this._adActivityShowing = false;
                this.isAdPaused = false;
                if (window.sfx && typeof window.sfx.resumeAfterAd === "function") {
                    window.sfx.resumeAfterAd();
                }
            }
            if (this._externalUiTimer) {
                clearTimeout(this._externalUiTimer);
                this._externalUiTimer = null;
            }
            this._externalUiActive = false;
            if (this._billingFlowActive) {
                setTimeout(() => {
                    this._billingFlowActive = false;
                    if (this._billingFlowTimer) {
                        clearTimeout(this._billingFlowTimer);
                        this._billingFlowTimer = null;
                    }
                }, 600);
            }
            if (!wasOverlayFlow) {
                if (window.MarinextAnalytics && typeof window.MarinextAnalytics.markSessionResumed === "function") {
                    window.MarinextAnalytics.markSessionResumed();
                }
                this.requestResumeUpdateCheck(900);
            }
            this.scheduleCanvasResize([60]);
            const now = Date.now();
            if (
                window.MarinextCloudBridge &&
                typeof window.MarinextCloudBridge.queryBillingPurchases === "function" &&
                now - (this._lastResumeBillingSync || 0) > 3000
            ) {
                this._lastResumeBillingSync = now;
                try { window.MarinextCloudBridge.queryBillingPurchases(false); } catch (e) {}
            }
        };

        window.onMarinextConfigChanged = (metrics) => {
            try {
                this.applyNativeDisplayMetrics(metrics);
                this.syncAnalyticsUserProperties();
                this.resizeCanvas();
                if (typeof this.ensureActiveStudioTabVisible === "function") {
                    this.ensureActiveStudioTabVisible();
                }
                this.scheduleCanvasResize([60, 150, 260]);
            } catch (e) {}
        };

        window.onMarinextWindowFocusChanged = (hasFocus, isMultiWindow) => {
            try {
                if (!hasFocus) {
                    this.resetInputs();
                    if (window.sfx && typeof window.sfx.pauseForAd === "function") {
                        window.sfx.pauseForAd();
                    }
                    if (isMultiWindow && this.state === "playing" && !this._adActivityShowing) {
                        this._multiWindowAutoPaused = true;
                        const tMw = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                        this.showQuickToast(tMw("multiWindowPausedToast") || "⏸️ Çoklu pencere odağı değişti — oyun güvenle duraklatıldı", "#38bdf8", 2200);
                    }
                } else {
                    const wasMwPaused = Boolean(this._multiWindowAutoPaused);
                    this._multiWindowAutoPaused = false;
                    if (!this._adActivityShowing && !this.isAdPaused) {
                        if (window.sfx && typeof window.sfx.resumeAfterAd === "function") {
                            window.sfx.resumeAfterAd();
                        }
                    }
                    if (wasMwPaused) {
                        this.accumulator = 0;
                        this.lastTime = performance.now();
                    }
                    this.scheduleCanvasResize([40, 150]);
                }
            } catch (e) {}
        };

        window.onMarinextThermalStatus = (status) => {
            try {
                const st = Number(status) || 0;
                const nextMult = st >= 4 ? 0.68 : (st === 3 ? 0.76 : (st === 2 ? 0.88 : 1.0));
                if (Math.abs((this._thermalScaleMult || 1) - nextMult) > 0.02) {
                    this._thermalScaleMult = nextMult;
                    if (st >= 3 && Array.isArray(this.particles) && this.particles.length > 18) {
                        this.particles.length = 18;
                    }
                    this.resizeCanvas();
                }
            } catch (e) {}
        };

        window.onMarinextPlayGamesAuth = (authed, playerName, playerId, statusMsg) => {
            this.playGamesAuthed = !!authed;
            if (playerName) {
                this.playGamesPlayerName = playerName;
                if (!this.playerName || this.playerName === "Gölge Şövalye") {
                    this.playerName = playerName.slice(0, 24);
                    this.updateProfileDisplay();
                }
            }
            if (playerId) this.playGamesPlayerId = playerId;
            this.updateCloudStatusUI(statusMsg);
            this.syncLeaderboardToPlayGames();
            if (this.playGamesAuthed) {
                this.syncUnlockedAchievementsToPlayGames();
            }
        };

        window.onMarinextPlayGamesUiFallback = (kind) => {
            try {
                const msg = (window.getMarinextUiText && window.getMarinextUiText(this.lang, "playGamesUiFallbackToast"))
                    || "ℹ️ Google Play Games penceresi açılamadı; canlı sıralamanız oyun içinden görüntülendi.";
                this.showQuickToast(msg, "#ffd166", 4200);
                const syncEl = document.getElementById("lb-sync-status");
                if (syncEl) {
                    syncEl.style.color = "#ffd166";
                    syncEl.textContent = msg;
                }
            } catch (e) {}
        };

        window.onMarinextCloudSnapshotLoaded = (cloudJsonStr, sourceLabel) => {
            if (!cloudJsonStr || cloudJsonStr.length < 3) return;
            try {
                const cloudData = JSON.parse(cloudJsonStr);
                if (!cloudData || Number(cloudData.schemaVersion) !== 5) return;
                const currentData = this.buildSavePayloadObject();
                const merged = this.mergeCloudSaveObjects(currentData, cloudData);
                if (merged) {
                    this.applySaveDataObject(merged, { preserveActiveSelection: this.state === "playing" });
                    if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
                        const vipReverted = this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
                        if (vipReverted) {
                            this._needsHealedCloudResync = true;
                        }
                    }
                    const mergedStr = JSON.stringify(this.buildSavePayloadObject());
                    localStorage.setItem("marinext2100_save_v5_season1", mergedStr);
                    if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.saveLocalBackup === "function") {
                        window.MarinextCloudBridge.saveLocalBackup(mergedStr);
                    }
                    this.buildMapNodes();
                    this.buildTrollMapNodes();
                    this.updateMapUI();
                    this.updateProfileDisplay();
                    if (this._needsHealedCloudResync) {
                        this._needsHealedCloudResync = false;
                        this.saveProgress(true);
                        this.syncLeaderboardToPlayGames();
                    }
                    if (this.playGamesAuthed) {
                        this.syncUnlockedAchievementsToPlayGames();
                    }
                    this.updateCloudStatusUI(`${sourceLabel || "Google Drive"} senkronize edildi ✓`);
                }
            } catch (e) {}
        };

        window.onMarinextLeaderboardLoaded = (entriesJsonStr) => {
            if (!entriesJsonStr) return;
            try {
                const parsed = JSON.parse(entriesJsonStr);
                if (Array.isArray(parsed)) {
                    this.realPlayGamesLeaderboardEntries = parsed;
                    const lbScreen = document.getElementById("screen-leaderboard");
                    if (lbScreen && !lbScreen.classList.contains("hidden")) {
                        this.renderLeaderboardUI();
                    }
                    this.syncLiveCloudLeaderboard();
                }
            } catch (e) {}
        };
    }

    updateCloudStatusUI(customNote = "") {
        const badge = document.getElementById("cloud-status-badge");
        const timeEl = document.getElementById("cloud-sync-time");
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const trNote = customNote && typeof window.translateMarinextGameText === "function"
            ? window.translateMarinextGameText(customNote, this.lang)
            : customNote;
        if (badge) {
            if (this.playGamesAuthed) {
                const pName = this.playGamesPlayerName ? ` (${this.playGamesPlayerName})` : "";
                badge.textContent = t("cloudBadgeConnected", { name: pName }) || `🎮 Play Games & GDrive: BAĞLI${pName}`;
                badge.style.borderColor = "#34d399";
                badge.style.color = "#6ee7b7";
            } else {
                badge.textContent = t("cloudBadgeActive") || "☁️ Google Drive Yedek: AKTİF";
                badge.style.borderColor = "#00f2fe";
                badge.style.color = "#00f2fe";
            }
        }
        if (timeEl) {
            const nowStr = new Date(this.lastCloudSaveTime || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
            const extra = trNote ? ` • ${trNote}` : "";
            timeEl.textContent = t("cloudSyncStatusLine", {
                time: nowStr,
                lvl: this.unlockedLevels,
                troll: this.unlockedTrollLevels,
                coins: this.walletGoldCoins,
                extra
            }) || `Son Kayıt: ${nowStr} • Bölüm: ${this.unlockedLevels}/100 (Trol: ${this.unlockedTrollLevels}/50) • Coin: ${this.walletGoldCoins} ✪${extra}`;
        }
    }

    triggerManualCloudSync() {
        this.saveProgress(true);
        this.syncLeaderboardToPlayGames();
        if (window.MarinextCloudBridge) {
            try {
                if (typeof window.MarinextCloudBridge.signInPlayGames === "function") {
                    window.MarinextCloudBridge.signInPlayGames(true);
                }
                if (typeof window.MarinextCloudBridge.loadCloudSnapshot === "function") {
                    window.MarinextCloudBridge.loadCloudSnapshot();
                }
                this.updateCloudStatusUI("Play Games & Google Drive senkronize ediliyor...");
                return;
            } catch (e) {}
        }
        this.updateCloudStatusUI("Cihaz & Tarayıcı Bulut Kaydı Güncellendi ✓");
    }

    exportCloudSaveToDrive() {
        this.saveProgress(true);
        const payloadStr = JSON.stringify(this.buildSavePayloadObject(), null, 2);
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.shareBackupToDrive === "function") {
            try {
                window.MarinextCloudBridge.shareBackupToDrive(payloadStr);
                this.updateCloudStatusUI("Google Drive paylaşım ekranı açıldı ✓");
                return;
            } catch (e) {}
        }
        try {
            const blob = new Blob([payloadStr], { type: "application/json;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Marinext-2100-GoogleDrive-Yedek.json";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            this.updateCloudStatusUI("Yedek dosyası indirildi (Google Drive'a yükleyebilirsiniz) ✓");
        } catch (e) {}
    }

    getInstalledAppVersionCode() {
        let installedCode = MARINEXT_APP_VERSION_CODE;
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAppVersionInfo === "function") {
            try {
                const info = JSON.parse(window.MarinextCloudBridge.getAppVersionInfo());
                if (info && Number.isFinite(Number(info.versionCode))) {
                    installedCode = Number(info.versionCode);
                }
            } catch (e) {}
        }
        return installedCode;
    }

    syncPreReleaseSafetyFromRemote(remote, installedCode) {
        if (!remote || typeof remote !== "object") return false;
        const code = Number.isFinite(Number(installedCode)) ? Number(installedCode) : this.getInstalledAppVersionCode();
        const prodCode = Number(
            remote.channels && remote.channels.production !== undefined
                ? remote.channels.production
                : remote.versionCode
        );
        if (Number.isFinite(prodCode) && prodCode > 0) {
            try {
                localStorage.setItem("marinext_last_known_prod_code", String(prodCode));
            } catch (e) {}
            this._versionTrackResolved = true;
        }
        const wasPreRelease = Boolean(this._isPreReleaseBuild);
        const nextPreRelease = !Number.isFinite(prodCode) || code > prodCode;
        this._isPreReleaseBuild = nextPreRelease;
        return !wasPreRelease && nextPreRelease;
    }

    async resolvePreReleaseSafetyAsync(timeoutMs = 2400) {
        if (this._versionTrackResolved) return true;
        try {
            if (window.MarinextRemoteConfig) {
                if (window.MarinextRemoteConfig.rawVersionData) {
                    this.syncPreReleaseSafetyFromRemote(window.MarinextRemoteConfig.rawVersionData);
                    return this._versionTrackResolved;
                }
                const ready = window.MarinextRemoteConfig.readyPromise
                    || (typeof window.MarinextRemoteConfig.fetchConfig === "function" ? window.MarinextRemoteConfig.fetchConfig() : null);
                if (ready) {
                    await this._awaitWithTimeout(ready, timeoutMs);
                    if (window.MarinextRemoteConfig.rawVersionData) {
                        this.syncPreReleaseSafetyFromRemote(window.MarinextRemoteConfig.rawVersionData);
                    }
                }
            }
        } catch (e) {}
        return this._versionTrackResolved;
    }

    async startSafeAdMobStartup() {
        if (this.hasVipPass() || this.isAndroidTvMode()) return;
        await this.resolvePreReleaseSafetyAsync(2400);
        if (typeof navigator !== "undefined" && navigator.onLine === false && !this._versionTrackResolved) {
            if (!this._onlineAdInitHooked && typeof window !== "undefined") {
                this._onlineAdInitHooked = true;
                window.addEventListener("online", async () => {
                    try {
                        if (window.MarinextRemoteConfig) {
                            window.MarinextRemoteConfig.readyPromise = null;
                            await window.MarinextRemoteConfig.fetchConfig();
                        }
                    } catch (e) {}
                    await this.resolvePreReleaseSafetyAsync(2400);
                    if (!this.hasVipPass() && !this.isAndroidTvMode() && !this.adMobInitialized) {
                        this.initAdMob();
                    }
                    this.syncLiveCloudLeaderboard();
                }, { once: true });
            }
            return;
        }
        this.initAdMob();
    }

    queryPlayStoreUpdateInfo(timeoutMs = 4000) {
        return new Promise((resolve) => {
            const fallback = { ok: false, updateAvailability: 0, availableVersionCode: 0, error: "unavailable" };
            if (!window.MarinextCloudBridge || typeof window.MarinextCloudBridge.checkPlayStoreUpdateAsync !== "function") {
                resolve(fallback);
                return;
            }
            if (!this._playUpdatePending) this._playUpdatePending = new Map();
            if (!window.__marinextPlayUpdateListenerInstalled) {
                window.__marinextPlayUpdateListenerInstalled = true;
                window.onMarinextPlayUpdateInfo = (reqId, rawJson) => {
                    try {
                        const gameInst = window.game;
                        const entry = gameInst && gameInst._playUpdatePending ? gameInst._playUpdatePending.get(reqId) : null;
                        if (!entry) return;
                        clearTimeout(entry.timer);
                        gameInst._playUpdatePending.delete(reqId);
                        let parsed = null;
                        try {
                            parsed = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
                        } catch (parseErr) {
                            parsed = { ok: false, updateAvailability: 0, availableVersionCode: 0, error: "parse_error" };
                        }
                        entry.resolve(parsed || fallback);
                    } catch (e) {}
                };
            }
            const reqId = ++this._playUpdateReqSeq;
            const timer = setTimeout(() => {
                if (this._playUpdatePending && this._playUpdatePending.has(reqId)) {
                    this._playUpdatePending.delete(reqId);
                    resolve({ ok: false, updateAvailability: 0, availableVersionCode: 0, error: "timeout" });
                }
            }, Math.max(500, Number(timeoutMs) || 4000));
            this._playUpdatePending.set(reqId, { resolve, timer });
            try {
                window.MarinextCloudBridge.checkPlayStoreUpdateAsync(reqId);
            } catch (err) {
                clearTimeout(timer);
                this._playUpdatePending.delete(reqId);
                resolve({ ok: false, updateAvailability: 0, availableVersionCode: 0, error: "bridge_error" });
            }
        });
    }

    requestResumeUpdateCheck(delayMs = 450) {
        if (this._resumeUpdateTimer) {
            clearTimeout(this._resumeUpdateTimer);
            this._resumeUpdateTimer = null;
        }
        if (this._updateModalDismissedThisSession) return;
        if (this.state === "playing" || this.state === "paused") {
            this._pendingUpdateCheck = true;
            return;
        }
        this._resumeUpdateTimer = setTimeout(() => {
            this._resumeUpdateTimer = null;
            if (this.state === "playing" || this.state === "paused") {
                this._pendingUpdateCheck = true;
                return;
            }
            this.checkAppUpdateOnStartup({ force: false, fromResume: true });
        }, Math.max(50, Number(delayMs) || 450));
    }

    async checkAppUpdateOnStartup(opts = {}) {
        const force = Boolean(opts && opts.force);
        const fromResume = Boolean(opts && opts.fromResume);
        const isNativeAndroid = Boolean(
            window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAppVersionInfo === "function"
        );
        // Never show a Google Play Store update prompt on Web / iOS browser builds
        if (!isNativeAndroid) return;

        if (force) {
            this._updateModalDismissedThisSession = false;
        } else if (this._updateModalDismissedThisSession) {
            return;
        }
        if (this._updateCheckInFlight) return;
        const now = Date.now();
        if (!force && this._lastUpdateCheckAt && (now - this._lastUpdateCheckAt) < 30000) {
            return;
        }

        const installedCode = this.getInstalledAppVersionCode();
        const updateScreen = document.getElementById("screen-update");
        const btnDoUpdate = document.getElementById("btn-do-update");
        const btnLater = document.getElementById("btn-later-update");
        const btnCloseX = document.getElementById("btn-close-update-x");
        const storeUrlFallback = "https://play.google.com/store/apps/details?id=com.cgstudiohome.marinext2100";

        const closeUpdateModal = () => {
            this._updateModalDismissedThisSession = true;
            if (updateScreen) updateScreen.classList.add("hidden");
            setTimeout(() => {
                this.checkStartupWhatsNew();
                if (window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
                    window.MarinextTvPad.scheduleStartupIntroCheck(400);
                }
            }, 180);
        };
        if (btnLater) btnLater.onclick = closeUpdateModal;
        if (btnCloseX) btnCloseX.onclick = closeUpdateModal;

        this._updateCheckInFlight = true;
        this._lastUpdateCheckAt = now;
        let openedUpdateModal = false;

        try {
            // Track comes from explicit Settings choice (ephemeral pre-release inference runs after remote load)
            let nativeTrack = "";
            if (typeof window.MarinextCloudBridge.getBuildTrack === "function") {
                try {
                    nativeTrack = window.MarinextCloudBridge.getBuildTrack();
                } catch (e) {}
            }
            let savedTrack = "";
            try {
                savedTrack = localStorage.getItem("marinext_test_track") || "";
            } catch (e) {}

            // Reuse RemoteConfig cached version.json ONLY when fresh (<30s) and not forced/resumed
            const rc = window.MarinextRemoteConfig || null;
            const fetchedAt = (rc && Number(rc.rawVersionDataFetchedAt)) || 0;
            let remote = (!force && !fromResume && rc && rc.rawVersionData && fetchedAt > 0 && (now - fetchedAt) < 30000)
                ? rc.rawVersionData
                : null;
            if (!remote) {
                const versionEndpoints = [
                    "https://cgstudiohome.com/marinext2100/version.json?t=" + Date.now(),
                    "https://raw.githubusercontent.com/cgstudiohome/cgstudiohome.github.io/main/marinext2100/version.json?t=" + Date.now(),
                    "https://cevatturk.github.io/marinext2100/version.json?t=" + Date.now()
                ];
                for (const endpoint of versionEndpoints) {
                    let timerId = null;
                    try {
                        const controller = (typeof AbortController !== "undefined") ? new AbortController() : null;
                        if (controller) {
                            timerId = setTimeout(() => { try { controller.abort(); } catch (e) {} }, 2500);
                        }
                        const r = await fetch(endpoint, {
                            cache: "no-store",
                            ...(controller ? { signal: controller.signal } : {})
                        });
                        if (r && r.ok) {
                            remote = await r.json();
                            if (window.MarinextRemoteConfig) {
                                window.MarinextRemoteConfig.rawVersionData = remote;
                                window.MarinextRemoteConfig.rawVersionDataFetchedAt = Date.now();
                            }
                            break;
                        }
                    } catch (err) {
                    } finally {
                        if (timerId) {
                            clearTimeout(timerId);
                            timerId = null;
                        }
                    }
                }
            }

            // Keep AdMob test mode & internal sandbox safe on pre-release builds without affecting update prompts
            if (remote) {
                const enteredPreRelease = this.syncPreReleaseSafetyFromRemote(remote, installedCode);
                if (
                    enteredPreRelease &&
                    !this.isAndroidTvMode() &&
                    !this.hasVipPass() &&
                    (this.adMobInitialized || this._adMobInitPromise) &&
                    this._adMobInitIsTesting !== true
                ) {
                    this.reinitAdMobForCurrentTrack();
                }
            }

            // HARD PLAY STORE VETO ON PHONE / FOLDABLE / TABLET:
            // Play Core AppUpdateManager is officially unsupported on Android TV (always returns API_NOT_AVAILABLE),
            // so Android TV uses channel-isolated version.json while phones/tablets require Play Store confirmation.
            const isTvUpdate = this.isAndroidTvMode();
            const hasPlayCoreBridge = typeof window.MarinextCloudBridge.checkPlayStoreUpdateAsync === "function";
            const usePlayCoreVeto = !isTvUpdate && hasPlayCoreBridge;

            // Ephemeral auto-internal fallback ONLY when user never picked a channel & build is unmistakably pre-release internal
            const prodCode = Number(remote && remote.channels && remote.channels.production);
            const alphaCode = Number(remote && remote.channels && remote.channels.alpha);
            const internalCode = Number(remote && remote.channels && remote.channels.internal);
            const maxPublicCode = Math.max(
                Number.isFinite(prodCode) ? prodCode : 0,
                Number.isFinite(alphaCode) ? alphaCode : 0
            );
            const isLikelyInternalApk = Boolean(
                Number.isFinite(prodCode) && prodCode > 0 &&
                Number.isFinite(alphaCode) && alphaCode > 0 &&
                Number.isFinite(internalCode) && internalCode > maxPublicCode &&
                (usePlayCoreVeto ? installedCode > maxPublicCode : (installedCode - maxPublicCode) >= 2)
            );
            const currentTrack = nativeTrack || savedTrack || (isLikelyInternalApk ? "internal" : "production");

            let playConfirmed = false;
            let playAvailableCode = 0;

            if (usePlayCoreVeto) {
                const playInfo = await this.queryPlayStoreUpdateInfo(4000);
                playAvailableCode = Number(playInfo && playInfo.availableVersionCode) || 0;
                const availState = Number(playInfo && playInfo.updateAvailability);
                // UpdateAvailability.UPDATE_AVAILABLE = 2, DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS = 3
                playConfirmed = Boolean(
                    playInfo &&
                    playInfo.ok === true &&
                    (availState === 2 || availState === 3) &&
                    playAvailableCode > installedCode
                );
                if (!playConfirmed) {
                    this._pendingUpdateCheck = false;
                    return;
                }
            }

            const trackCode = Number(
                remote && remote.channels && remote.channels[currentTrack] !== undefined
                    ? remote.channels[currentTrack]
                    : (remote && remote.versionCode)
            );
            if (!usePlayCoreVeto && (!Number.isFinite(trackCode) || trackCode <= installedCode)) {
                this._pendingUpdateCheck = false;
                return;
            }
            if (usePlayCoreVeto && Number.isFinite(trackCode) && trackCode <= installedCode) {
                // Tester explicitly selected an up-to-date channel (e.g. production) while enrolled in internal testing
                this._pendingUpdateCheck = false;
                return;
            }
            const effectiveTargetCode = usePlayCoreVeto ? playAvailableCode : trackCode;

            // Do not interrupt active or paused gameplay; queue check for return to Map screen
            if (this.state === "playing" || this.state === "paused") {
                this._pendingUpdateCheck = true;
                return;
            }
            this._pendingUpdateCheck = false;

            if (typeof window.applyMarinextExtendedUI === "function") {
                window.applyMarinextExtendedUI(this);
            }

            let resolvedVerName = "";
            if (remote && remote.channels && remote.channelNames) {
                const checkKeys = ["production", "alpha", "internal"];
                for (let kIdx = 0; kIdx < checkKeys.length; kIdx++) {
                    const k = checkKeys[kIdx];
                    if (Number(remote.channels[k]) === effectiveTargetCode && remote.channelNames[k]) {
                        resolvedVerName = String(remote.channelNames[k]);
                        break;
                    }
                }
                if (!resolvedVerName && Number.isFinite(trackCode) && effectiveTargetCode >= trackCode && remote.channelNames[currentTrack]) {
                    resolvedVerName = String(remote.channelNames[currentTrack]);
                }
            }

            let newVerEl = document.getElementById("update-new-version");
            if (resolvedVerName) {
                if (!newVerEl) {
                    const descEl = document.getElementById("update-modal-desc");
                    if (descEl) {
                        newVerEl = document.createElement("strong");
                        newVerEl.id = "update-new-version";
                        newVerEl.style.color = "#ffd166";
                        descEl.appendChild(document.createTextNode(" ("));
                        descEl.appendChild(newVerEl);
                        descEl.appendChild(document.createTextNode(")"));
                    }
                }
                if (newVerEl) {
                    newVerEl.textContent = "v" + resolvedVerName;
                }
            }

            const linkChangelog = document.getElementById("link-update-changelog");
            if (linkChangelog) {
                linkChangelog.classList.toggle("hidden", isTvUpdate && isNativeAndroid);
                linkChangelog.onclick = (e) => {
                    e.preventDefault();
                    if (window.sfx && typeof window.sfx.coin === "function") window.sfx.coin();
                    this.openExternalUrlSafe("https://cgstudiohome.com/marinext2100/release-notes.html");
                };
            }
            if (btnDoUpdate) {
                btnDoUpdate.onclick = () => {
                    this._updateModalDismissedThisSession = true;
                    if (updateScreen) updateScreen.classList.add("hidden");
                    if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.openPlayStoreUpdate === "function") {
                        try {
                            window.MarinextCloudBridge.openPlayStoreUpdate();
                            return;
                        } catch (e) {}
                    }
                    this.openExternalUrlSafe((remote && remote.storeUrl) || storeUrlFallback);
                };
            }
            if (updateScreen) {
                updateScreen.classList.remove("hidden");
                openedUpdateModal = true;
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(80);
                }
            }
        } catch (e) {
            // Fail-closed: offline or unreachable -> silently continue game
        } finally {
            this._updateCheckInFlight = false;
            if (!openedUpdateModal && updateScreen && updateScreen.classList.contains("hidden")) {
                if (window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
                    window.MarinextTvPad.scheduleStartupIntroCheck(350);
                }
            }
        }
    }

    showWhatsNewModal(manualOpen = false) {
        const cat = (window.MARINEXT_WHATS_NEW_DATA && window.MARINEXT_WHATS_NEW_DATA[this.lang])
            || (window.MARINEXT_WHATS_NEW_DATA && window.MARINEXT_WHATS_NEW_DATA.en)
            || (window.MARINEXT_WHATS_NEW_DATA && window.MARINEXT_WHATS_NEW_DATA.tr)
            || {};

        const titleEl = document.getElementById("whats-new-title");
        const subEl = document.getElementById("whats-new-subtitle");
        const listEl = document.getElementById("whats-new-list");
        const btnOk = document.getElementById("btn-whats-new-ok");
        const btnWeb = document.getElementById("btn-whats-new-weblink");
        const btnCloseX = document.getElementById("btn-close-whats-new-x");
        const modal = document.getElementById("screen-whats-new");

        if (!modal) return;

        if (titleEl && cat.title) titleEl.textContent = cat.title;
        if (subEl && cat.subtitle) subEl.textContent = cat.subtitle;
        if (btnOk && cat.btnOk) btnOk.textContent = cat.btnOk;
        if (btnWeb && cat.btnWeb) btnWeb.textContent = cat.btnWeb;

        if (listEl && Array.isArray(cat.items)) {
            listEl.innerHTML = cat.items.map(item => `
                <div style="display:flex; align-items:flex-start; gap:12px; background:rgba(255,255,255,0.04); border:1px solid rgba(0,242,254,0.18); border-radius:10px; padding:10px 12px;">
                    <div style="font-size:22px; line-height:1; flex-shrink:0; margin-top:1px;">${item.icon}</div>
                    <div style="flex:1;">
                        <div style="color:#00f2fe; font-size:13.5px; font-weight:700;">${item.title}</div>
                        <div style="color:#cbd5e1; font-size:12px; margin-top:2px; line-height:1.45;">${item.desc}</div>
                    </div>
                </div>
            `).join("");
        }

        const dismiss = () => {
            modal.classList.add("hidden");
            try {
                localStorage.setItem("marinext2100_last_seen_version", String(MARINEXT_APP_VERSION_CODE));
            } catch (e) {}
            if (window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
                window.MarinextTvPad.scheduleStartupIntroCheck(350);
            }
        };

        if (btnOk) {
            btnOk.onclick = () => {
                window.sfx.coin();
                dismiss();
            };
        }
        if (btnCloseX) {
            btnCloseX.onclick = () => {
                dismiss();
            };
        }
        if (btnWeb) {
            btnWeb.onclick = () => {
                window.sfx.coin();
                this.openExternalUrlSafe("https://cgstudiohome.com/marinext2100/release-notes.html");
            };
        }

        modal.classList.remove("hidden");
    }

    checkStartupWhatsNew() {
        try {
            const hasConsent = localStorage.getItem("marinext_privacy_consent_v1");
            const lastSeenVer = localStorage.getItem("marinext2100_last_seen_version");
            if (hasConsent && lastSeenVer !== String(MARINEXT_APP_VERSION_CODE)) {
                const updateScreen = document.getElementById("screen-update");
                const firstConsentScreen = document.getElementById("screen-first-consent");
                const tutorialScreen = document.getElementById("screen-tutorial");
                const tvIntroScreen = document.getElementById("screen-tv-pad-intro");
                const tvPadScreen = document.getElementById("screen-tv-pad");
                const isAnyModalOpen = (updateScreen && !updateScreen.classList.contains("hidden")) ||
                                       (firstConsentScreen && !firstConsentScreen.classList.contains("hidden")) ||
                                       (tutorialScreen && !tutorialScreen.classList.contains("hidden")) ||
                                       (tvIntroScreen && !tvIntroScreen.classList.contains("hidden")) ||
                                       (tvPadScreen && !tvPadScreen.classList.contains("hidden"));
                if (!isAnyModalOpen) {
                    this.showWhatsNewModal(false);
                }
            }
        } catch (e) {}
    }

    getHighestClearedCampaignLevel() {
        const lvl100Cleared = Array.isArray(this.starsPerLevel) && (Number(this.starsPerLevel[99]) || 0) > 0;
        if (lvl100Cleared) return 100;
        return Math.max(0, (Number(this.unlockedLevels) || 1) - 1);
    }

    getHighestClearedGlobalLevel() {
        const campCleared = this.getHighestClearedCampaignLevel();
        if (!this.act2Unlocked || campCleared < 100) return campCleared;
        const lvl150Cleared = Array.isArray(this.starsPerAct2Level) && (Number(this.starsPerAct2Level[49]) || 0) > 0;
        if (lvl150Cleared) return 150;
        return 100 + Math.max(0, (Number(this.unlockedAct2Levels) || 1) - 1);
    }

    getItemMilestoneUnlockLevel(item) {
        if (!item) return 0;
        const m = TOURNAMENT_MILESTONES.find((x) => x.itemId === item.id || x.heroId === item.id);
        return m ? m.level : 0;
    }

    sanitizeUnlockedInventory() {
        if (this._devAct2Override) return false;
        const defaultItems = ["skin_cyan", "helmet_crest", "gear_katana", "visor_slit", "aura_none", "cape_pink"];
        const maxClearedAll = this.getHighestClearedGlobalLevel();
        const isVipActive = this.hasVipPass();
        let changed = false;

        if (Array.isArray(this.claimedMilestones)) {
            const validClaimed = this.claimedMilestones.filter((mid) => {
                const m = TOURNAMENT_MILESTONES.find((x) => x.id === mid);
                return m && maxClearedAll >= m.level;
            });
            if (validClaimed.length !== this.claimedMilestones.length) {
                this.claimedMilestones = validClaimed;
                changed = true;
            }
        }

        if (Array.isArray(this.ownedItems)) {
            const nextOwned = [];
            for (const id of this.ownedItems) {
                if (defaultItems.includes(id)) {
                    if (!nextOwned.includes(id)) nextOwned.push(id);
                    continue;
                }
                const custItem = CUSTOMIZE_CATALOG.find((c) => c.id === id);
                if (custItem) {
                    if (custItem.vipOnly) {
                        if (!isVipActive) { changed = true; continue; }
                    } else {
                        const mLvl = this.getItemMilestoneUnlockLevel(custItem);
                        if (mLvl > 0 && maxClearedAll < mLvl) { changed = true; continue; }
                        if ((Number(custItem.reqWorld) || 1) > 1 && !this.isWorldReachable(custItem.reqWorld)) {
                            changed = true;
                            continue;
                        }
                    }
                    if (!nextOwned.includes(id)) nextOwned.push(id);
                    continue;
                }
                const shopItem = SHOP_CATALOG.find((s) => s.id === id);
                if (shopItem) {
                    if (!shopItem.vipOnly && (Number(shopItem.reqWorld) || 1) > 1 && !this.isWorldReachable(shopItem.reqWorld)) {
                        changed = true;
                        continue;
                    }
                    if (!nextOwned.includes(id)) nextOwned.push(id);
                }
            }
            for (const dId of defaultItems) {
                if (!nextOwned.includes(dId)) { nextOwned.push(dId); changed = true; }
            }
            if (nextOwned.length !== this.ownedItems.length) changed = true;
            this.ownedItems = nextOwned;
        }

        if (Array.isArray(this.ownedCharacters)) {
            const nextChars = ["default"];
            for (const hid of this.ownedCharacters) {
                if (hid === "default") continue;
                const hero = HERO_CHARACTERS_CATALOG.find((h) => h.id === hid);
                if (!hero) { changed = true; continue; }
                if (hero.vipOnly) {
                    if (!isVipActive) { changed = true; continue; }
                } else {
                    const mLvl = this.getItemMilestoneUnlockLevel(hero);
                    if (mLvl > 0 && maxClearedAll < mLvl) { changed = true; continue; }
                    if ((Number(hero.reqWorld) || 1) > 1 && !this.isWorldReachable(hero.reqWorld)) {
                        changed = true;
                        continue;
                    }
                }
                if (!nextChars.includes(hid)) nextChars.push(hid);
            }
            if (nextChars.length !== this.ownedCharacters.length) changed = true;
            this.ownedCharacters = nextChars;
        }

        const vipBillingPending = !this.billingEntitlements || (!this.billingEntitlements.verifiedOnline && !isVipActive);

        // Verify active hero and equipped slots are genuinely permitted
        const activeHero = HERO_CHARACTERS_CATALOG.find((h) => h.id === (this.equippedHeroChar || "default"));
        const activeHeroMLvl = this.getItemMilestoneUnlockLevel(activeHero);
        const heroPermitted = activeHero && (
            activeHero.id === "default" ||
            ((activeHero.vipOnly || activeHero.vipEarlyAccess) && (isVipActive || vipBillingPending)) ||
            (
                Array.isArray(this.ownedCharacters) &&
                this.ownedCharacters.includes(activeHero.id) &&
                this.isWorldReachable(activeHero.reqWorld) &&
                (activeHeroMLvl === 0 || maxClearedAll >= activeHeroMLvl)
            )
        );
        if (!heroPermitted) {
            this.equippedHeroChar = "default";
            changed = true;
        }

        const slotDefs = [
            ["skin", "equippedSkin", "cyan"],
            ["helmet", "equippedHelmet", "crest"],
            ["backGear", "equippedBackGear", "katana"],
            ["visor", "equippedVisor", "slit"],
            ["aura", "equippedAura", "none"],
            ["cape", "equippedCape", "#ff2a85"]
        ];
        for (const [cat, prop, defVal] of slotDefs) {
            const curVal = this[prop];
            if (!curVal || curVal === defVal) continue;
            const itemObj = CUSTOMIZE_CATALOG.find((c) => c.category === cat && c.value === curVal);
            const itemMLvl = this.getItemMilestoneUnlockLevel(itemObj);
            const permitted = itemObj && (
                (!itemObj.vipOnly && itemObj.cost === 0) ||
                (itemObj.vipOnly && (isVipActive || vipBillingPending)) ||
                (
                    !itemObj.vipOnly &&
                    Array.isArray(this.ownedItems) &&
                    this.ownedItems.includes(itemObj.id) &&
                    this.isWorldReachable(itemObj.reqWorld) &&
                    (itemMLvl === 0 || maxClearedAll >= itemMLvl)
                )
            );
            if (!permitted) {
                this[prop] = defVal;
                changed = true;
            }
        }
        return changed;
    }

    syncMilestoneCustomizationUnlocks() {
        let changed = false;
        const maxClearedAll = this.getHighestClearedGlobalLevel();
        for (const m of TOURNAMENT_MILESTONES) {
            if (maxClearedAll >= m.level) {
                if (m.itemId && !this.ownedItems.includes(m.itemId)) {
                    this.ownedItems.push(m.itemId);
                    changed = true;
                }
                if (m.heroId && !(this.ownedCharacters || []).includes(m.heroId)) {
                    if (!Array.isArray(this.ownedCharacters)) this.ownedCharacters = ["default"];
                    this.ownedCharacters.push(m.heroId);
                    changed = true;
                }
            }
        }
        if (this.sanitizeUnlockedInventory()) changed = true;
        if (changed) {
            this.saveProgress();
        }
    }

    isWorldReachable(reqWorld) {
        const rw = Number(reqWorld) || 1;
        if (rw <= 1 || this._devAct2Override) return true;
        if (rw <= 10) {
            const neededLevel = (rw - 1) * 10 + 1;
            return this.getEffectiveUnlockedLevels() >= neededLevel;
        }
        const neededAct2 = (rw - 11) * 10 + 1;
        return Boolean(this.act2Unlocked) && this.getEffectiveUnlockedAct2Levels() >= neededAct2;
    }

    getDefaultSlotValue(category) {
        if (category === "skin") return "cyan";
        return "none";
    }

    getItemGameplayPerk(item) {
        if (!item) return { desc: "⚡ Standart Siber Donanım", bonuses: {} };
        const tier = item.vipOnly ? 6 : Math.max(1, Math.min(6, Math.round((Number(item.cost) || 10) / 25)));
        if (item.category === "helmet") {
            const scMult = +(tier * 0.025).toFixed(3);
            const coinCh = +(tier * 0.02).toFixed(2);
            return {
                desc: `👑 Koleksiyon Prestiji: +%${Math.round(scMult * 100)} Skor & +%${Math.round(coinCh * 100)} Coin Şansı`,
                bonuses: { scoreMult: scMult, coinBonusChance: coinCh }
            };
        }
        if (item.category === "backGear") {
            const scMult = +(tier * 0.03).toFixed(3);
            const coinCh = +(tier * 0.025).toFixed(2);
            return {
                desc: `✨ Sırt Ekipmanı Prestiji: +%${Math.round(scMult * 100)} Skor & +%${Math.round(coinCh * 100)} Coin Şansı`,
                bonuses: { scoreMult: scMult, coinBonusChance: coinCh }
            };
        }
        if (item.category === "skin") {
            const scMult = +(tier * 0.025).toFixed(3);
            const coinCh = +(tier * 0.02).toFixed(2);
            return {
                desc: `🛡️ Zırh Koleksiyonu: +%${Math.round(scMult * 100)} Skor & +%${Math.round(coinCh * 100)} Coin Şansı`,
                bonuses: { scoreMult: scMult, coinBonusChance: coinCh }
            };
        }
        if (item.category === "visor") {
            const magBonus = 12 + tier * 8;
            const coinCh = +(tier * 0.025).toFixed(2);
            return {
                desc: `👁️ Hazine Tarayıcı: +${magBonus}px Algılama Alanı & +%${Math.round(coinCh * 100)} Coin Şansı`,
                bonuses: { magnetRadiusBonus: magBonus, coinBonusChance: coinCh }
            };
        }
        if (item.category === "aura") {
            if (item.value === "none") {
                return { desc: "⭕ Sade Görünüm (Ekstra Aura Yok)", bonuses: {} };
            }
            const scMult = +(tier * 0.035).toFixed(3);
            const magBonus = tier * 7;
            return {
                desc: `✨ Enerji Aurası: +%${Math.round(scMult * 100)} Skor Çarpanı & +${magBonus}px Mıknatıs Alanı`,
                bonuses: { scoreMult: scMult, magnetRadiusBonus: magBonus }
            };
        }
        if (item.category === "cape") {
            const scMult = +(tier * 0.025).toFixed(3);
            const coinCh = +(tier * 0.03).toFixed(2);
            return {
                desc: `🧣 Pelerin Prestiji: +%${Math.round(scMult * 100)} Skor & +%${Math.round(coinCh * 100)} Coin Şansı`,
                bonuses: { scoreMult: scMult, coinBonusChance: coinCh }
            };
        }
        return { desc: "⚡ Özel Siber Donanım", bonuses: {} };
    }

    isUpgradeActive(id) {
        if (!id) return false;
        const rawItem = SHOP_CATALOG.find((i) => i.id === id);
        if (rawItem && rawItem.vipOnly) {
            return Boolean(this.hasVipPass() && Array.isArray(this.enabledVipUpgrades) && this.enabledVipUpgrades.includes(id));
        }
        if (rawItem && (Number(rawItem.reqWorld) || 1) > 1 && !this.isWorldReachable(rawItem.reqWorld)) {
            return false;
        }
        return Boolean(
            Array.isArray(this.ownedItems) &&
            this.ownedItems.includes(id) &&
            !(Array.isArray(this.disabledUpgrades) && this.disabledUpgrades.includes(id))
        );
    }

    isVipMk2Active(id) {
        if (!id) return false;
        return Boolean(
            this.hasVipPass() &&
            this.isUpgradeActive(id) &&
            Array.isArray(this.enabledVipMk2) &&
            this.enabledVipMk2.includes(id)
        );
    }

    toggleUpgradeActive(id) {
        if (!id) return false;
        const rawItem = SHOP_CATALOG.find((i) => i.id === id);
        if (rawItem && rawItem.vipOnly) {
            if (!this.hasVipPass()) return false;
            if (!Array.isArray(this.enabledVipUpgrades)) this.enabledVipUpgrades = [];
            const idx = this.enabledVipUpgrades.indexOf(id);
            const nowOn = idx === -1;
            if (nowOn) this.enabledVipUpgrades.push(id);
            else this.enabledVipUpgrades.splice(idx, 1);
            if (window.sfx && typeof window.sfx.coin === "function") window.sfx.coin();
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("upgrade_toggled", { item_id: id, active: nowOn, vip_module: true });
            }
            this.saveProgress();
            return nowOn;
        }
        if (!Array.isArray(this.ownedItems) || !this.ownedItems.includes(id)) return false;
        if (!Array.isArray(this.disabledUpgrades)) this.disabledUpgrades = [];
        const idx = this.disabledUpgrades.indexOf(id);
        const nowOn = idx !== -1;
        if (nowOn) this.disabledUpgrades.splice(idx, 1);
        else this.disabledUpgrades.push(id);
        if (window.sfx && typeof window.sfx.coin === "function") window.sfx.coin();
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("upgrade_toggled", { item_id: id, active: nowOn, vip_module: false });
        }
        this.saveProgress();
        return nowOn;
    }

    toggleVipMk2Active(id) {
        if (!id || !this.hasVipPass() || !this.isUpgradeActive(id)) return false;
        if (!Array.isArray(this.enabledVipMk2)) this.enabledVipMk2 = [];
        const idx = this.enabledVipMk2.indexOf(id);
        const nowOn = idx === -1;
        if (nowOn) this.enabledVipMk2.push(id);
        else this.enabledVipMk2.splice(idx, 1);
        if (window.sfx && typeof window.sfx.coin === "function") window.sfx.coin();
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("upgrade_mk2_toggled", { item_id: id, active: nowOn });
        }
        this.saveProgress();
        return nowOn;
    }

    getPlayerUpgrades() {
        let extraHearts = 0;
        let extraJumps = this.isUpgradeActive("tripleJump") ? 1 : 0;
        let speedBonus = this.isUpgradeActive("speedBoots") ? 0.78 : 0;
        let airControlBonus = 0;
        let jumpMult = 1;
        let hasGlide = false;
        let invulnBonus = 0;
        let fireCooldownReduction = 0;
        let hasMagnet = this.isUpgradeActive("emeraldMagnet");
        let magnetRadius = 160;
        let scoreMult = 1;
        let coinBonusChance = 0;
        let startShield = this.isUpgradeActive("startShield");
        let startFire = this.isUpgradeActive("startFire");
        let phoenixAutoRevive = false;
        const isVipActive = this.hasVipPass();

        // 1. Shop Upgrades — Sv.1 (Standard) -> Sv.2 (👑 VIP MK-II strictly opt-in!)
        if (this.isUpgradeActive("heart1")) {
            extraHearts += 1;
            invulnBonus += this.isVipMk2Active("heart1") ? 38 : 20;
        }
        if (this.isUpgradeActive("heart2")) {
            airControlBonus += this.isVipMk2Active("heart2") ? 0.50 : 0.35;
            jumpMult += this.isVipMk2Active("heart2") ? 0.10 : 0.06;
        }
        if (this.isUpgradeActive("heart3")) {
            scoreMult += this.isVipMk2Active("heart3") ? 0.55 : 0.25;
            coinBonusChance += this.isVipMk2Active("heart3") ? 0.55 : 0.25;
        }
        if (this.isUpgradeActive("startShield") && this.isVipMk2Active("startShield")) {
            invulnBonus += 22;
        }
        if (this.isUpgradeActive("startFire") && this.isVipMk2Active("startFire")) {
            fireCooldownReduction += 4;
        }
        if (this.isUpgradeActive("speedBoots") && this.isVipMk2Active("speedBoots")) {
            speedBonus += 0.55;
        }
        if (this.isUpgradeActive("emeraldMagnet") && this.isVipMk2Active("emeraldMagnet")) {
            magnetRadius += 100;
        }
        if (this.isUpgradeActive("tripleJump") && this.isVipMk2Active("tripleJump")) {
            jumpMult += 0.04;
            hasGlide = true;
        }

        // Opt-In VIP Power Modules (0 automatic changes until player toggles them ON!)
        if (this.isUpgradeActive("vip_quantum_core")) {
            scoreMult += 0.25;
            coinBonusChance += 0.25;
            hasMagnet = true;
            magnetRadius += 60;
            invulnBonus += 15;
        }
        if (this.isUpgradeActive("vip_plasma_overdrive")) {
            speedBonus += 0.52;
            airControlBonus += 0.15;
            fireCooldownReduction += 4;
        }
        if (this.isUpgradeActive("vip_phoenix_core")) {
            phoenixAutoRevive = true;
        }

        const applyBonusObj = (b) => {
            if (!b) return;
            if (b.extraHearts) extraHearts += b.extraHearts;
            if (b.extraJumps) extraJumps = Math.max(extraJumps, b.extraJumps);
            if (b.speedBonus) speedBonus += b.speedBonus;
            if (b.airControlBonus) airControlBonus += b.airControlBonus;
            if (b.jumpMultBonus) jumpMult += b.jumpMultBonus;
            if (b.hasGlide) hasGlide = true;
            if (b.invulnBonus) invulnBonus += b.invulnBonus;
            if (b.fireCooldownReduction) fireCooldownReduction += b.fireCooldownReduction;
            if (b.hasMagnet) hasMagnet = true;
            if (b.magnetRadiusBonus) magnetRadius += b.magnetRadiusBonus;
            if (b.scoreMult) scoreMult += b.scoreMult;
            if (b.coinBonusChance) coinBonusChance += b.coinBonusChance;
            if (b.startShield) startShield = true;
            if (b.startFire) startFire = true;
            if (b.phoenixAutoRevive) phoenixAutoRevive = true;
        };

        // 2. Active Hero Character Perks
        const heroObj = HERO_CHARACTERS_CATALOG.find((h) => h.id === (this.equippedHeroChar || "default"));
        const maxClearedAll = this.getHighestClearedGlobalLevel();
        const heroMilestoneLvl = this.getItemMilestoneUnlockLevel(heroObj);
        const heroPermitted = Boolean(
            heroObj && (
                heroObj.id === "default" ||
                (heroObj.vipOnly && isVipActive) ||
                (heroObj.vipEarlyAccess && isVipActive) ||
                this._devAct2Override ||
                (
                    (this.ownedCharacters || []).includes(heroObj.id) &&
                    this.isWorldReachable(heroObj.reqWorld) &&
                    (heroMilestoneLvl === 0 || maxClearedAll >= heroMilestoneLvl)
                )
            )
        );
        if (heroPermitted && heroObj && heroObj.bonuses) {
            applyBonusObj(heroObj.bonuses);
        }

        // 3. Equipped Customization Item Perks
        const defSlotVals = {
            helmet: "crest",
            backGear: "katana",
            skin: "cyan",
            visor: "slit",
            aura: "none",
            cape: "#ff2a85"
        };
        const effSlots = {
            helmet: defSlotVals.helmet,
            backGear: defSlotVals.backGear,
            skin: defSlotVals.skin,
            visor: defSlotVals.visor,
            aura: defSlotVals.aura,
            cape: defSlotVals.cape
        };
        const equippedPairs = [
            { cat: "helmet", val: this.equippedHelmet },
            { cat: "backGear", val: this.equippedBackGear },
            { cat: "skin", val: this.equippedSkin },
            { cat: "visor", val: this.equippedVisor },
            { cat: "aura", val: this.equippedAura },
            { cat: "cape", val: this.equippedCape }
        ];
        let hasVipCustEquipped = false;
        for (const ep of equippedPairs) {
            const itemObj = CUSTOMIZE_CATALOG.find((i) => i.category === ep.cat && i.value === ep.val);
            if (!itemObj) continue;
            const itemMilestoneLvl = this.getItemMilestoneUnlockLevel(itemObj);
            const itemPermitted = (!itemObj.vipOnly && itemObj.cost === 0) ||
                (itemObj.vipOnly && isVipActive) ||
                Boolean(this._devAct2Override) ||
                (
                    !itemObj.vipOnly &&
                    Array.isArray(this.ownedItems) &&
                    this.ownedItems.includes(itemObj.id) &&
                    this.isWorldReachable(itemObj.reqWorld) &&
                    (itemMilestoneLvl === 0 || maxClearedAll >= itemMilestoneLvl)
                );
            if (itemPermitted) {
                effSlots[ep.cat] = ep.val;
                if (itemObj.vipOnly && isVipActive) hasVipCustEquipped = true;
                const perk = this.getItemGameplayPerk(itemObj);
                if (perk && perk.bonuses) applyBonusObj(perk.bonuses);
            }
        }

        const hasVipHeroEquipped = Boolean(isVipActive && heroObj && (heroObj.vipOnly || (heroObj.vipEarlyAccess && !(this.ownedCharacters || []).includes(heroObj.id))));
        const hasAnyVipBoost = isVipActive && (
            this.isUpgradeActive("vip_quantum_core") ||
            this.isUpgradeActive("vip_plasma_overdrive") ||
            this.isUpgradeActive("vip_phoenix_core") ||
            SHOP_CATALOG.some((it) => !it.vipOnly && this.isVipMk2Active(it.id)) ||
            hasVipHeroEquipped ||
            hasVipCustEquipped
        );

        return {
            extraHearts: Math.min(hasAnyVipBoost ? 4 : 3, extraHearts),
            extraJumps: Math.min(2, extraJumps),
            speedBonus: Math.min(hasAnyVipBoost ? 2.05 : 1.65, speedBonus),
            airControlBonus: Math.min(hasAnyVipBoost ? 1.05 : 0.85, airControlBonus),
            jumpMult: Math.min(hasAnyVipBoost ? 1.24 : 1.18, jumpMult),
            hasGlide,
            invulnBonus: Math.min(hasAnyVipBoost ? 90 : 60, invulnBonus),
            fireCooldownMax: Math.max(hasAnyVipBoost ? 7 : 10, 22 - fireCooldownReduction),
            hasMagnet,
            magnetRadius: Math.min(hasAnyVipBoost ? 400 : 320, magnetRadius),
            scoreMult: +Math.min(hasAnyVipBoost ? 3.6 : 3.0, scoreMult).toFixed(2),
            coinBonusChance: Math.min(hasAnyVipBoost ? 1.0 : 0.85, coinBonusChance),
            startShield,
            startFire,
            phoenixAutoRevive,
            skinId: effSlots.skin,
            helmetId: effSlots.helmet,
            backGearId: effSlots.backGear,
            visorId: effSlots.visor,
            auraId: effSlots.aura,
            capeColor: effSlots.cape,
            heroCharId: heroPermitted ? (this.equippedHeroChar || "default") : "default"
        };
    }

    scheduleLeaderboardAutoSync() {
        if (this._lbAutoSyncTimer) clearTimeout(this._lbAutoSyncTimer);
        this._lbAutoSyncTimer = setTimeout(() => {
            this.syncLeaderboardToPlayGames();
        }, 2200);
    }

    addGoldCoins(amount, isBossGift = false) {
        if (!isBossGift) {
            this.collectedGoldCoins = (this.collectedGoldCoins || 0) + amount;
        }
        this.walletGoldCoins = (this.walletGoldCoins || 0) + amount;
        this.saveProgress();
        this.scheduleLeaderboardAutoSync();
    }

    addCrystals(amount, isBossGift = false) {
        this.collectedCoins += amount;
        this.walletCoins += amount;
        this.saveProgress();
        this.scheduleLeaderboardAutoSync();
    }

    addEmeralds(amount, isBossGift = false) {
        if (!isBossGift) {
            this.collectedEmeralds += amount;
        }
        this.walletEmeralds += amount;
        this.saveProgress();
        this.scheduleLeaderboardAutoSync();
    }

    syncAct2Milestones() {
        const lvl100Stars = Array.isArray(this.starsPerLevel) ? (Number(this.starsPerLevel[99]) || 0) : 0;
        const a2Stars = Array.isArray(this.starsPerAct2Level) ? this.starsPerAct2Level : [];
        this.act2Unlocked = Boolean(lvl100Stars > 0);
        this.act2UnlockedAbilities = {
            dash: Boolean(this.act2Unlocked),
            slam: Boolean(this.act2Unlocked && ((Number(this.unlockedAct2Levels) || 1) >= 11 || (Number(a2Stars[9]) || 0) > 0)),
            timeSlow: Boolean(this.act2Unlocked && ((Number(this.unlockedAct2Levels) || 1) >= 21 || (Number(a2Stars[19]) || 0) > 0)),
            companionDrone: Boolean(this.act2Unlocked && ((Number(this.unlockedAct2Levels) || 1) >= 31 || (Number(a2Stars[29]) || 0) > 0))
        };
    }

    getEffectiveUnlockedLevels() {
        return this._devAct2Override ? 100 : (this.unlockedLevels || 1);
    }

    getEffectiveUnlockedAct2Levels() {
        return this._devAct2Override ? 50 : (this.unlockedAct2Levels || 1);
    }

    isAbilityUnlocked(abilityId) {
        if (this._devAct2Override) return true;
        return Boolean(this.act2UnlockedAbilities && this.act2UnlockedAbilities[abilityId]);
    }

    logAbilityUsed(abilityId) {
        if (!window.MarinextAnalytics) return;
        const activeLvl = this.isAct2Mode
            ? (101 + (this.selectedAct2Level || 0))
            : (this.isTrollMode ? (this.selectedTrollLevel || 0) + 1 : (this.selectedLevel || 0) + 1);
        window.MarinextAnalytics.logEvent("ability_used", {
            ability_id: abilityId,
            level: activeLvl,
            is_act2: Boolean(this.isAct2Mode)
        });
    }

    activateTimeSlow() {
        if (this.state !== "playing" || !this.isAbilityUnlocked("timeSlow")) return false;
        if ((this.timeSlowTimer || 0) > 0 || (this.timeSlowCooldown || 0) > 0) return false;
        this.timeSlowTimer = 210;
        this.timeSlowCooldown = 480;
        if (window.sfx && typeof window.sfx.timeSlow === "function") window.sfx.timeSlow();
        if (this.player) {
            this.spawnParticles(this.player.x + this.player.w / 2, this.player.y + this.player.h / 2, 20, "#e0aaff", 4.5);
            const tChrono = (window.getMarinextUiText && window.getMarinextUiText(this.lang, "toastTimeSlowActive"))
                || "⏱️ KRONO-FREN AKTİF!";
            this.floatingTexts.push(new window.FloatingText(this.player.x + 16, this.player.y - 16, tChrono, "#e0aaff"));
        }
        this.logAbilityUsed("timeSlow");
        return true;
    }

    damageEnemy(en, amount = 1, sourceX = null, fromFireball = false) {
        if (!en || en.dead) return false;
        if (en.hasFrontShield && fromFireball && sourceX !== null) {
            const facingRight = en.vx >= 0;
            const hitFromFront = (facingRight && sourceX > en.x + en.w * 0.42) || (!facingRight && sourceX < en.x + en.w * 0.58);
            if (hitFromFront) {
                window.sfx.blockHit();
                this.spawnParticles(sourceX, en.y + en.h * 0.5, 8, "#00f2fe", 3.5);
                this.floatingTexts.push(new window.FloatingText(en.x + en.w / 2, en.y - 8, "🛡 ÖN KALKAN!", "#00f2fe"));
                return false;
            }
        }
        en.hp -= amount;
        en.hurtFlash = 8;
        if (en.hp <= 0) {
            en.dead = true;
            window.sfx.stomp();
            this.score += 200;
            this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, 16, "#ff7b00", 4);
            this.floatingTexts.push(new window.FloatingText(en.x + 16, en.y, "+200", "#ff7b00"));
            if (en.type === "splitter" && !en.isSplitChild && typeof window.Enemy === "function") {
                for (const dir of [-1, 1]) {
                    const child = new window.Enemy({
                        x: Math.max(en.minX, Math.min(en.maxX - 28, en.x + dir * 16)),
                        y: en.y + 8,
                        type: "splitter",
                        minX: en.minX,
                        maxX: en.maxX,
                        isSplitChild: true,
                        vx: dir * 2.2,
                        vy: -4.8
                    }, en.levelIndex);
                    child.baseY = en.baseY;
                    this.enemies.push(child);
                }
            }
            if (en.isSubMissionEnemy) {
                this.recordSubMissionProgress(en.x + en.w / 2, en.y);
            } else {
                this.recordEnemyDefeated(en);
            }
        } else {
            window.sfx.blockHit();
        }
        return true;
    }

    onPlayerGroundSlamImpact(player) {
        if (!player) return;
        const pcx = player.x + player.w / 2;
        const pbot = player.y + player.h;
        this.spawnParticles(pcx, pbot, 22, "#ffd166", 5.2);
        if (Array.isArray(this.crackedBlocks)) {
            for (const cb of this.crackedBlocks) {
                if (cb.broken) continue;
                const overlapX = pcx + 34 > cb.x && pcx - 34 < cb.x + cb.w;
                const nearY = Math.abs(pbot - cb.y) < 64;
                if (overlapX && nearY) {
                    cb.broken = true;
                    window.sfx.blockHit();
                    this.spawnParticles(cb.x + cb.w / 2, cb.y + cb.h / 2, 24, "#ffd166", 5.5);
                    this.floatingTexts.push(new window.FloatingText(cb.x + cb.w / 2, cb.y - 10, "💥 ZEMİN KIRILDI!", "#ffd166"));
                }
            }
        }
        if (Array.isArray(this.enemies)) {
            for (const en of this.enemies) {
                if (en.dead) continue;
                const ecx = en.x + en.w / 2;
                const ecy = en.y + en.h / 2;
                if (Math.abs(ecx - pcx) < 135 && Math.abs(ecy - pbot) < 75) {
                    this.damageEnemy(en, 2, pcx, false);
                }
            }
        }
        if (this.boss && !this.boss.dead && !this.boss.shieldActive) {
            const bcx = this.boss.x + this.boss.w / 2;
            if (Math.abs(bcx - pcx) < 145 && Math.abs(this.boss.y + this.boss.h - pbot) < 90) {
                const directHeadSlam = pbot <= this.boss.y + 52;
                const slamBase = typeof this.boss.resolveHitDamage === "function" ? this.boss.resolveHitDamage("slam") : 2;
                const stompBase = typeof this.boss.resolveHitDamage === "function" ? this.boss.resolveHitDamage("stomp") : 3;
                const dmg = directHeadSlam ? Math.max(slamBase, stompBase) : slamBase;
                const dealt = this.boss.takeDamage(dmg, this, directHeadSlam);
                if (directHeadSlam && dealt > 0) {
                    this.floatingTexts.push(new window.FloatingText(this.boss.x + 44, this.boss.y - 10, `💥 SÜPER EZMELİ VURUŞ! (-${dealt} CAN)`, "#06d6a0"));
                }
            }
        }
    }

    getHitNowText() {
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        return d.hitNowText || "🎯 ŞİMDİ VUR!";
    }

    getLocalizedLevelInfo(idx, isTroll = false, isAct2 = false) {
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        if (isAct2) {
            const base = (window.ACT2_LEVEL_INFO && window.ACT2_LEVEL_INFO[idx]) || (window.ACT2_LEVEL_INFO && window.ACT2_LEVEL_INFO[0]) || {
                id: idx,
                displayNumber: 101 + idx,
                world: "DÜNYA 11",
                shortName: `Öte ${101 + idx}`,
                name: `Bölüm ${101 + idx}`,
                desc: "",
                themeColor: "#00f2fe",
                isBossLevel: false
            };
            if (this.lang === "tr") return base;
            const a2Cat = (window.MARINEXT_ACT2_I18N && (window.MARINEXT_ACT2_I18N[this.lang] || window.MARINEXT_ACT2_I18N.en)) || {};
            const shortName = (a2Cat.shortNames && a2Cat.shortNames[idx]) || base.shortName;
            const dispNum = base.displayNumber || (101 + idx);
            const name = `${d.levelWord} ${dispNum}: ${shortName}`;
            const wIdx = Math.min(4, Math.floor(idx / 10));
            const world = (a2Cat.worlds && a2Cat.worlds[wIdx]) || `${d.worldWord} ${11 + wIdx}`;
            const scDesc = (a2Cat.scenarioDescs && base.scenarioType && a2Cat.scenarioDescs[base.scenarioType]) || "";
            const desc = scDesc ? `${name} — ${scDesc}` : base.desc;
            return { ...base, shortName, name, world, desc };
        }
        if (isTroll) {
            const base = (window.TROLL_LEVEL_INFO && window.TROLL_LEVEL_INFO[idx]) || (window.TROLL_LEVEL_INFO && window.TROLL_LEVEL_INFO[0]) || {
                id: idx,
                world: `😡 TROL ${idx + 1}/50`,
                shortName: `Trol ${idx + 1}`,
                name: `Trol ${idx + 1}`,
                desc: "",
                themeColor: "#ff2a85",
                isBossLevel: false
            };
            if (this.lang === "tr") return base;
            const shortName = (d.trollShortNames && d.trollShortNames[idx]) || base.shortName;
            const name = `${d.trollBadge} ${d.levelWord} ${idx + 1}: ${shortName}`;
            const world = `😡 ${d.trollBadge} ${idx + 1}/50`;
            const desc = `${name} — ${d.trollDescTemplate || base.desc}`;
            return { ...base, shortName, name, world, desc };
        }
        const base = (window.LEVEL_INFO && window.LEVEL_INFO[idx]) || (window.LEVEL_INFO && window.LEVEL_INFO[0]) || {
            id: idx,
            world: "DÜNYA 1",
            shortName: `Bölüm ${idx + 1}`,
            name: `Bölüm ${idx + 1}`,
            desc: "",
            themeColor: "#00f2fe",
            isBossLevel: false
        };
        if (this.lang === "tr") return base;
        const shortName = (d.levelShortNames && d.levelShortNames[idx]) || base.shortName;
        const name = `${d.levelWord} ${idx + 1}: ${shortName}`;
        const regionIdx = Math.min(9, Math.floor(idx / 10));
        const world = (d.worldRegions && d.worldRegions[regionIdx]) || `${d.worldWord} ${regionIdx + 1}`;
        const desc = `${name} — ${base.isBossLevel ? (d.bossDescTemplate || base.desc) : (d.levelDescTemplate || base.desc)}`;
        return { ...base, shortName, name, world, desc };
    }

    getLocalizedSignText(sg) {
        if (this.isAndroidTvMode() && !this.isTrollMode && !this.isAct2Mode && this.selectedLevel === 0 && sg && typeof sg.text === "string" && sg.text.includes("A/D")) {
            const tvMode = window.MarinextTV ? window.MarinextTV.inputMode : "tv_remote";
            const swapped = !!(tvMode === "gamepad" && window.MarinextTV && typeof window.MarinextTV.isAbSwapped === "function" && window.MarinextTV.isAbSwapped());
            const signKey = tvMode === "gamepad" ? (swapped ? "tvSignHintGamepadSwapped" : "tvSignHintGamepad") : "tvSignHintRemote";
            const tvTxt = (window.getMarinextUiText ? window.getMarinextUiText(this.lang, signKey) : "")
                || (swapped && window.getMarinextUiText ? window.getMarinextUiText(this.lang, "tvSignHintGamepad") : "");
            if (tvTxt) return tvTxt;
        }
        if (this.lang === "tr") return sg.text;
        if (typeof window.translateMarinextGameText === "function" && sg && sg.text) {
            const direct = window.translateMarinextGameText(sg.text, this.lang);
            if (direct && direct !== sg.text) {
                return direct;
            }
        }
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const idx = this.isAct2Mode ? this.selectedAct2Level : (this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel);
        const loc = this.getLocalizedLevelInfo(idx, this.isTrollMode, this.isAct2Mode);
        if (this.isTrollMode) {
            return `😡 ${loc.name} — ${d.trollSignHint || ""}`;
        }
        return `${loc.name} — ${d.signHint || ""}`;
    }

    enableHorizontalDragScroll(el) {
        if (!el || el._dragScrollBound) return;
        el._dragScrollBound = true;
        let isDown = false;
        let startX = 0;
        let startScroll = 0;
        let moved = 0;

        el.addEventListener("pointerdown", (e) => {
            if (e.pointerType === "touch" || e.button !== 0) return;
            isDown = true;
            moved = 0;
            startX = e.clientX;
            startScroll = el.scrollLeft;
            el.classList.add("is-dragging");
        });
        window.addEventListener("pointermove", (e) => {
            if (!isDown) return;
            const dx = e.clientX - startX;
            moved = Math.max(moved, Math.abs(dx));
            el.scrollLeft = startScroll - dx;
        });
        const stopDrag = () => {
            if (!isDown) return;
            isDown = false;
            el.classList.remove("is-dragging");
            if (moved > 6) {
                el._suppressNextClick = true;
                setTimeout(() => { el._suppressNextClick = false; }, 60);
            }
        };
        window.addEventListener("pointerup", stopDrag);
        window.addEventListener("pointercancel", stopDrag);
        el.addEventListener("click", (e) => {
            if (el._suppressNextClick) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
    }

    buildWorldFilterTabs() {
        const tabsBar = document.getElementById("world-tabs-bar");
        if (!tabsBar) return;
        this.enableHorizontalDragScroll(tabsBar);
        tabsBar.innerHTML = "";
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const wPrefix = t("worldTabPrefix") || "Dünya";
        const act2Open = Boolean(this.act2Unlocked || this._devAct2Override);

        const allLabel = act2Open
            ? (t("act2WorldAllUnified") || "🌍 Tümü (1-150)")
            : (t("worldAll") || "🌍 Tümü (1-100)");

        const worldItems = [
            { filterVal: -1, label: allLabel, isAct2: false },
            { filterVal: 0, label: `💎 ${wPrefix} 1 (1-10)`, isAct2: false },
            { filterVal: 1, label: `🌋 ${wPrefix} 2 (11-20)`, isAct2: false },
            { filterVal: 2, label: `⚡ ${wPrefix} 3 (21-30)`, isAct2: false },
            { filterVal: 3, label: `🌌 ${wPrefix} 4 (31-40)`, isAct2: false },
            { filterVal: 4, label: `❄️ ${wPrefix} 5 (41-50)`, isAct2: false },
            { filterVal: 5, label: `🧪 ${wPrefix} 6 (51-60)`, isAct2: false },
            { filterVal: 6, label: `☁️ ${wPrefix} 7 (61-70)`, isAct2: false },
            { filterVal: 7, label: `🏛️ ${wPrefix} 8 (71-80)`, isAct2: false },
            { filterVal: 8, label: `🕳️ ${wPrefix} 9 (81-90)`, isAct2: false },
            { filterVal: 9, label: `👑 ${wPrefix} 10 (91-100)`, isAct2: false }
        ];

        if (act2Open) {
            const act2Themes = Array.isArray(window.ACT2_WORLD_THEMES) ? window.ACT2_WORLD_THEMES : [];
            act2Themes.forEach((wt, wi) => {
                const startN = 101 + wi * 10;
                const endN = startN + 9;
                worldItems.push({
                    filterVal: 10 + wi,
                    label: `${wt.icon} ${wPrefix} ${wt.worldNum} (${startN}-${endN})`,
                    isAct2: true
                });
            });
        }

        let activeTabEl = null;
        worldItems.forEach((item) => {
            const isActive = this.selectedWorldFilter === item.filterVal;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `world-tab-btn${item.isAct2 ? " act2-world-tab" : ""}${isActive ? " active" : ""}`;
            btn.textContent = item.label;
            btn.addEventListener("click", () => {
                this.selectedWorldFilter = item.filterVal;
                if (item.filterVal === -1) {
                    this.selectedAct2WorldFilter = -1;
                } else if (item.filterVal >= 10) {
                    this.isAct2Mode = true;
                    this.selectedAct2WorldFilter = item.filterVal - 10;
                    const maxA2 = Math.max(0, Math.min(49, this.getEffectiveUnlockedAct2Levels() - 1));
                    if (Math.floor(this.selectedAct2Level / 10) !== this.selectedAct2WorldFilter) {
                        const worldStartA2 = this.selectedAct2WorldFilter * 10;
                        if (worldStartA2 <= maxA2) {
                            this.selectedAct2Level = Math.min(maxA2, worldStartA2 + 9);
                        }
                    }
                } else {
                    this.isAct2Mode = false;
                    const maxCamp = Math.max(0, Math.min(99, this.getEffectiveUnlockedLevels() - 1));
                    if (Math.floor(this.selectedLevel / 10) !== item.filterVal && item.filterVal * 10 <= maxCamp) {
                        this.selectedLevel = Math.min(maxCamp, item.filterVal * 10 + 9);
                    }
                }
                this._pendingResumeAfterVictoryMode = "";
                window.sfx.coin();
                if (!this._devAct2Override) this.saveProgress(false);
                this.buildWorldFilterTabs();
                this.updateMapUI();
            });
            if (isActive) activeTabEl = btn;
            tabsBar.appendChild(btn);
        });

        if (act2Open) {
            const wave2Btn = document.createElement("button");
            wave2Btn.type = "button";
            wave2Btn.className = "world-tab-btn act2-world-tab";
            wave2Btn.style.opacity = "0.68";
            wave2Btn.textContent = t("act2Wave2Soon") || "🔜 151-200 Dalga 2";
            wave2Btn.addEventListener("click", () => {
                window.sfx.blockHit();
                this.showQuickToast(t("act2Wave2Toast") || "🌌 Dünya 16–20 (Bölüm 151–200) Dalga 2 güncellemesiyle geliyor!", "#e0aaff");
            });
            tabsBar.appendChild(wave2Btn);
        }

        if (activeTabEl && typeof activeTabEl.scrollIntoView === "function") {
            requestAnimationFrame(() => {
                try {
                    activeTabEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                } catch (e) {}
            });
        }
    }

    isControllerNavMode() {
        if (this.isAndroidTvMode()) return true;
        const tv = window.MarinextTV;
        return Boolean(tv && (
            tv.isTvMode ||
            tv._phonePadActive ||
            tv.inputMode === "gamepad" ||
            tv.inputMode === "tv_remote" ||
            tv.inputMode === "phone_pad" ||
            tv.inputMode === "app_pad"
        ));
    }

    buildMapNodes() {
        this.buildWorldFilterTabs();
        const container = document.getElementById("level-nodes-container");
        if (!container) return;
        container.innerHTML = "";
        window.LEVEL_INFO.forEach((lvl, idx) => {
            const loc = this.getLocalizedLevelInfo(idx, false);
            const node = document.createElement("div");
            node.className = `map-node ${lvl.isBossLevel ? "boss-node" : ""}`;
            node.setAttribute("data-mode", "campaign");
            node.setAttribute("data-level", idx);
            node.innerHTML = `
                <div class="node-circle">${lvl.isBossLevel ? "☠" : idx + 1}</div>
                <div class="node-label">${loc.shortName}</div>
                <div class="node-stars" id="stars-${idx}">☆☆☆</div>
            `;
            node.addEventListener("click", () => {
                if (this.isLevelLockedByTvDemo(idx, false, false)) {
                    window.sfx.coin();
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: idx + 1, source: "map_node" });
                    }
                    this.openVipStore("tv_level_gate");
                    return;
                }
                if (idx < this.getEffectiveUnlockedLevels()) {
                    const wasAlreadySelected = (!this.isAct2Mode && this.selectedLevel === idx);
                    const nowTs = Date.now();
                    const isRapidSecondClick = (this._lastMapNodeClickKey === `c_${idx}` && (nowTs - (this._lastMapNodeClickAt || 0)) < 2500);
                    if (wasAlreadySelected && (this.isControllerNavMode() || isRapidSecondClick)) {
                        window.sfx.init();
                        this.isTrollMode = false;
                        this.startCampaignLevelWithFirstTutorial(idx);
                        return;
                    }
                    this.isAct2Mode = false;
                    this.selectedLevel = idx;
                    this._lastMapNodeClickKey = `c_${idx}`;
                    this._lastMapNodeClickAt = nowTs;
                    this._pendingResumeAfterVictoryMode = "";
                    if (this.selectedWorldFilter >= 10) {
                        this.selectedWorldFilter = Math.floor(idx / 10);
                    }
                    window.sfx.coin();
                    if (!this._devAct2Override) this.saveProgress(false);
                    this.buildWorldFilterTabs();
                    this.updateMapUI();
                    if (window.MarinextTV && this.isControllerNavMode()) {
                        window.MarinextTV.setFocus(node, false);
                    }
                }
            });
            container.appendChild(node);
        });

        const act2Open = Boolean(this.act2Unlocked || this._devAct2Override);
        if (act2Open) {
            const act2List = Array.isArray(window.ACT2_LEVEL_INFO) ? window.ACT2_LEVEL_INFO : [];
            act2List.forEach((lvl, idx) => {
                const loc = this.getLocalizedLevelInfo(idx, false, true);
                const node = document.createElement("div");
                node.className = `map-node act2-node ${lvl.isBossLevel ? "boss-node" : ""}`;
                node.setAttribute("data-mode", "act2");
                node.setAttribute("data-act2-level", idx);
                node.innerHTML = `
                    <div class="node-circle">${lvl.isBossLevel ? "☠" : (lvl.displayNumber || (101 + idx))}</div>
                    <div class="node-label">${loc.shortName}</div>
                    <div class="node-stars" id="stars-act2-${idx}">☆☆☆</div>
                `;
                node.addEventListener("click", () => {
                    if (this.isLevelLockedByTvDemo(idx, false, true)) {
                        window.sfx.coin();
                        if (window.MarinextAnalytics) {
                            window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: 101 + idx, source: "act2_node" });
                        }
                        this.openVipStore("tv_level_gate");
                        return;
                    }
                    if (idx < this.getEffectiveUnlockedAct2Levels()) {
                        const wasAlreadySelected = (this.isAct2Mode && this.selectedAct2Level === idx);
                        const nowTs = Date.now();
                        const isRapidSecondClick = (this._lastMapNodeClickKey === `a2_${idx}` && (nowTs - (this._lastMapNodeClickAt || 0)) < 2500);
                        if (wasAlreadySelected && (this.isControllerNavMode() || isRapidSecondClick)) {
                            window.sfx.init();
                            this.isTrollMode = false;
                            this.startLevel(idx, false, true);
                            return;
                        }
                        this.isAct2Mode = true;
                        this.selectedAct2Level = idx;
                        this._lastMapNodeClickKey = `a2_${idx}`;
                        this._lastMapNodeClickAt = nowTs;
                        this._pendingResumeAfterVictoryMode = "";
                        this.selectedAct2WorldFilter = Math.floor(idx / 10);
                        if (this.selectedWorldFilter >= 0 && this.selectedWorldFilter < 10) {
                            this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
                        }
                        window.sfx.coin();
                        if (!this._devAct2Override) this.saveProgress(false);
                        this.buildWorldFilterTabs();
                        this.updateMapUI();
                        if (window.MarinextTV && this.isControllerNavMode()) {
                            window.MarinextTV.setFocus(node, false);
                        }
                    }
                });
                container.appendChild(node);
            });
        }
    }

    buildTrollTierFilterTabs() {
        const tabsBar = document.getElementById("troll-tier-tabs-bar");
        if (!tabsBar) return;
        tabsBar.innerHTML = "";
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const tWord = d.trollBadge || "TROL";
        const allTxtMap = {
            tr: "😡 Tümü (1-50)",
            en: "😡 All (1-50)",
            ko: "😡 전체 (1-50)",
            ja: "😡 すべて (1-50)",
            zh: "😡 全部 (1-50)",
            ru: "😡 Все (1-50)",
            es: "😡 Todos (1-50)",
            fr: "😡 Tous (1-50)",
            it: "😡 Tutti (1-50)"
        };
        const allTxt = allTxtMap[this.lang] || allTxtMap.en;
        const tierTitles = [
            allTxt,
            `🤡 ${tWord} 1 (1-10)`,
            `☢️ ${tWord} 2 (11-20)`,
            `🙃 ${tWord} 3 (21-30)`,
            `🔥 ${tWord} 4 (31-40)`,
            `👑 ${tWord} 5 (41-50)`
        ];
        tierTitles.forEach((label, i) => {
            const filterVal = i - 1; // -1 for All (1-50), 0..4 for Tiers 1..5
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `world-tab-btn ${this.selectedTrollTierFilter === filterVal ? "active" : ""}`;
            btn.textContent = label;
            btn.addEventListener("click", () => {
                this.selectedTrollTierFilter = filterVal;
                window.sfx.coin();
                this.buildTrollTierFilterTabs();
                this.updateTrollMapUI();
            });
            tabsBar.appendChild(btn);
        });
    }

    buildTrollMapNodes() {
        this.buildTrollTierFilterTabs();
        const container = document.getElementById("troll-nodes-container");
        if (!container || !window.TROLL_LEVEL_INFO) return;
        container.innerHTML = "";
        window.TROLL_LEVEL_INFO.forEach((lvl, idx) => {
            const loc = this.getLocalizedLevelInfo(idx, true);
            const node = document.createElement("div");
            node.className = `map-node troll-node ${lvl.isBossLevel ? "boss-node" : ""}`;
            node.setAttribute("data-troll-level", idx);
            node.innerHTML = `
                <div class="node-circle">${lvl.isBossLevel ? "😡" : idx + 1}</div>
                <div class="node-label">${loc.shortName}</div>
                <div class="node-stars" id="troll-stars-${idx}">☆☆☆</div>
            `;
            node.addEventListener("click", () => {
                if (this.isLevelLockedByTvDemo(idx, true, false)) {
                    window.sfx.coin();
                    this.openVipStore("tv_troll_gate");
                    return;
                }
                if (idx < this.unlockedTrollLevels) {
                    const wasAlreadySelected = (this.selectedTrollLevel === idx);
                    const nowTs = Date.now();
                    const isRapidSecondClick = (this._lastTrollNodeClickIdx === idx && (nowTs - (this._lastTrollNodeClickAt || 0)) < 2500);
                    if (wasAlreadySelected && (this.isControllerNavMode() || isRapidSecondClick)) {
                        window.sfx.init();
                        this.isTrollMode = true;
                        document.getElementById("screen-troll").classList.add("hidden");
                        this.startLevel(idx, true, false);
                        return;
                    }
                    this.selectedTrollLevel = idx;
                    this._lastTrollNodeClickIdx = idx;
                    this._lastTrollNodeClickAt = nowTs;
                    window.sfx.coin();
                    this.updateTrollMapUI();
                    if (window.MarinextTV && this.isControllerNavMode()) {
                        window.MarinextTV.setFocus(node, false);
                    }
                }
            });
            node.addEventListener("dblclick", () => {
                if (idx < this.unlockedTrollLevels) {
                    this.selectedTrollLevel = idx;
                    this.isTrollMode = true;
                    document.getElementById("screen-troll").classList.add("hidden");
                    this.startLevel(this.selectedTrollLevel, true);
                }
            });
            container.appendChild(node);
        });
    }

    updateTrollMapUI() {
        if (this.selectedTrollLevel >= this.unlockedTrollLevels) {
            this.selectedTrollLevel = Math.max(0, this.unlockedTrollLevels - 1);
        }
        let selectedNodeEl = null;
        document.querySelectorAll(".troll-node").forEach((node, idx) => {
            const tierIdx = Math.floor(idx / 10);
            const visible = this.selectedTrollTierFilter === -1 || this.selectedTrollTierFilter === tierIdx;
            node.style.display = visible ? "" : "none";
            node.classList.toggle("unlocked", idx < this.unlockedTrollLevels);
            const isSel = idx === this.selectedTrollLevel;
            node.classList.toggle("selected", isSel);
            if (isSel && visible) selectedNodeEl = node;
            const labelEl = node.querySelector(".node-label");
            if (labelEl) {
                labelEl.textContent = this.getLocalizedLevelInfo(idx, true).shortName;
            }
            const stars = this.starsPerTrollLevel[idx] || 0;
            const starEl = document.getElementById(`troll-stars-${idx}`);
            if (starEl) {
                starEl.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
            }
        });
        if (selectedNodeEl && typeof selectedNodeEl.scrollIntoView === "function") {
            try {
                selectedNodeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            } catch (e) {}
        }
        const info = this.getLocalizedLevelInfo(this.selectedTrollLevel, true);
        if (info) {
            const wEl = document.getElementById("troll-preview-world");
            const tEl = document.getElementById("troll-preview-title");
            const dEl = document.getElementById("troll-preview-desc");
            if (wEl) wEl.textContent = info.world;
            if (tEl) tEl.textContent = info.name;
            if (dEl) dEl.textContent = info.desc;
        }
        const btnPlayTroll = document.getElementById("btn-play-troll");
        if (btnPlayTroll) {
            const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
            btnPlayTroll.textContent = `😡 ${d.trollBadge || "TROL"} ${this.selectedTrollLevel + 1}/50 • ${d.btnPlayTroll ? d.btnPlayTroll.replace(/^😡\s*/, "") : "BAŞLA ▶"}`;
        }
    }

    cancelRatePromptTimer() {
        if (this._ratePromptTimer) {
            clearTimeout(this._ratePromptTimer);
            this._ratePromptTimer = null;
        }
    }

    resetInputs() {
        this.input.left = false;
        this.input.right = false;
        this.input.jumpPressed = false;
        this.input.jumpHeld = false;
        this.input.firePressed = false;
        if (this.activeTouches) this.activeTouches.clear();
        if (this.keysHeld) {
            this.keysHeld.left = false;
            this.keysHeld.right = false;
            this.keysHeld.jump = false;
        }
        if (this.externalHeld) {
            this.externalHeld.left = false;
            this.externalHeld.right = false;
            this.externalHeld.jump = false;
        }
        if (window.MarinextTV && typeof window.MarinextTV.clearRuntimeInputs === "function") {
            window.MarinextTV.clearRuntimeInputs(250);
        }
        this.activeMouseBtn = null;
        ["touch-left", "touch-right", "touch-jump", "touch-fire"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.classList.remove("pressed");
        });
        this.syncFireButtonUI();
    }

    syncFireButtonUI() {
        if (!this.isAndroidTvMode()) {
            const canFire = Boolean(this.player && this.player.hasFire);
            if (this._lastCanFireUi !== canFire) {
                this._lastCanFireUi = canFire;
                const fireBtn = this._cachedFireBtn || document.getElementById("touch-fire");
                if (fireBtn) {
                    this._cachedFireBtn = fireBtn;
                    fireBtn.classList.toggle("fire-passive", !canFire);
                    fireBtn.setAttribute("aria-disabled", canFire ? "false" : "true");
                    if (!canFire) {
                        fireBtn.classList.remove("pressed");
                    }
                }
            }
        }
        this.syncAbilityTouchButtonsUI();
    }

    syncAbilityTouchButtonsUI(forcePadSync = false) {
        const hasDash = this.isAbilityUnlocked("dash");
        const dashCd = Boolean(hasDash && this.player && this.player.dashCooldown > 0);
        const hasSlam = this.isAbilityUnlocked("slam");
        const slamCd = Boolean(hasSlam && (!this.player || this.player.onGround || this.player.inReverseGravity));
        const hasTs = this.isAbilityUnlocked("timeSlow");
        const tsCd = Boolean(hasTs && ((this.timeSlowCooldown || 0) > 0 || (this.timeSlowTimer || 0) > 0));
        const hasFire = Boolean(this.player && this.player.hasFire);

        const coreStateKey = `${hasFire ? 1 : 0}${hasDash ? 1 : 0}${dashCd ? 1 : 0}${hasSlam ? 1 : 0}${hasTs ? 1 : 0}${tsCd ? 1 : 0}`;
        const stateKey = `${coreStateKey}${slamCd ? 1 : 0}`;
        const coreChanged = this._lastAbilityCoreKey !== coreStateKey;
        const slamChanged = this._lastAbilityUiKey !== stateKey;
        if (slamChanged) {
            this._lastAbilityUiKey = stateKey;
            this._lastAbilityCoreKey = coreStateKey;
            if (!this.isAndroidTvMode()) {
                const applySkillEl = (id, unlocked, onCd) => {
                    const el = document.getElementById(id);
                    if (!el) return;
                    el.classList.remove("hidden");
                    el.classList.toggle("ability-locked", !unlocked);
                    el.disabled = !unlocked;
                    el.setAttribute("aria-disabled", unlocked ? "false" : "true");
                    el.classList.toggle("cooldown-active", Boolean(unlocked && onCd));
                    if (!unlocked) el.classList.remove("pressed");
                };
                applySkillEl("touch-dash", hasDash, dashCd);
                applySkillEl("touch-slam", hasSlam, slamCd);
                applySkillEl("touch-timeslow", hasTs, tsCd);
            }
        }

        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            const nowMs = Date.now();
            if (forcePadSync || coreChanged || (slamChanged && (!this._lastPadCtxPushAt || (nowMs - this._lastPadCtxPushAt) >= 250))) {
                this._lastPadCtxPushAt = nowMs;
                window.MarinextTvPad.pushHostContextIfChanged(false);
            }
        }
    }

    initTouchControlsScale() {
        let saved = 100;
        try {
            const raw = Number(localStorage.getItem("marinext_touch_controls_scale"));
            if (Number.isFinite(raw) && raw >= 80 && raw <= 155) {
                saved = Math.round(raw / 5) * 5;
            }
        } catch (e) {}
        this.applyTouchControlsScale(saved, false);
    }

    applyTouchControlsScale(pct, persist = true) {
        const clamped = Math.max(80, Math.min(155, Math.round((Number(pct) || 100) / 5) * 5));
        this.touchControlsScalePct = clamped;
        const scale = (clamped / 100).toFixed(2);
        const hitPad = `${Math.round(14 * (clamped / 100))}px`;
        const touchRoot = document.getElementById("touch-controls");
        if (touchRoot) {
            touchRoot.style.setProperty("--touch-scale", scale);
            touchRoot.style.setProperty("--touch-hit-pad", hitPad);
        }
        const slider = document.getElementById("settings-touch-scale-slider");
        if (slider && String(slider.value) !== String(clamped)) {
            slider.value = String(clamped);
        }
        const valEl = document.getElementById("settings-touch-scale-val");
        if (valEl) {
            valEl.textContent = `${clamped}%`;
        }
        if (persist) {
            try {
                localStorage.setItem("marinext_touch_controls_scale", String(clamped));
            } catch (e) {}
        }
    }

    clearAdPauseState() {
        this._adRequestInFlight = false;
        this._interstitialInFlight = false;
        this._adActivityShowing = false;
        this.isAdPaused = false;
        if (window.sfx && typeof window.sfx.resumeAfterAd === "function") {
            window.sfx.resumeAfterAd();
        }
        setTimeout(() => {
            this.resizeCanvas();
            this.invalidateSafeTopCache();
        }, 80);
    }

    showQuickToast(text, color = "#ffd166", durationMs = 3400) {
        if (!text) return;
        const disableBlur = this.isAndroidTvMode() || (this.perfConfig && this.perfConfig.tier === "lite");
        let toast = document.getElementById("marinext-quick-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "marinext-quick-toast";
            toast.style.cssText = "position:fixed; top:24px; left:50%; transform:translateX(-50%); z-index:100000; padding:10px 22px; border-radius:999px; background:rgba(8,12,28,0.95); border:1.5px solid #ffd166; color:#ffffff; font-size:14px; font-weight:700; box-shadow:0 8px 32px rgba(0,0,0,0.65); pointer-events:none; transition:opacity 0.3s ease, transform 0.3s ease; opacity:0; text-align:center; max-width:90vw;";
            document.body.appendChild(toast);
        }
        toast.style.backdropFilter = disableBlur ? "none" : "blur(8px)";
        toast.style.borderColor = color;
        toast.textContent = typeof window.translateMarinextGameText === "function"
            ? window.translateMarinextGameText(text, this.lang)
            : text;
        toast.style.opacity = "1";
        toast.style.transform = "translateX(-50%) translateY(0)";
        if (this._toastTimer) clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => {
            if (toast) {
                toast.style.opacity = "0";
                toast.style.transform = "translateX(-50%) translateY(-10px)";
            }
        }, durationMs);
    }

    handleBackAction() {
        this.clearAdPauseState();
        const vipScreen = document.getElementById("screen-vip-store");
        if (vipScreen && !vipScreen.classList.contains("hidden")) {
            this.closeVipStore();
            return true;
        }
        const vipExpiredScreen = document.getElementById("screen-vip-expired");
        if (vipExpiredScreen && !vipExpiredScreen.classList.contains("hidden")) {
            window.sfx.coin();
            vipExpiredScreen.classList.add("hidden");
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
            return true;
        }
        const insuffScreen = document.getElementById("screen-insufficient-balance");
        if (insuffScreen && !insuffScreen.classList.contains("hidden")) {
            insuffScreen.classList.add("hidden");
            return true;
        }
        const avatarPickerScreen = document.getElementById("screen-avatar-picker");
        if (avatarPickerScreen && !avatarPickerScreen.classList.contains("hidden")) {
            avatarPickerScreen.classList.add("hidden");
            return true;
        }
        const lbScreen = document.getElementById("screen-leaderboard");
        if (lbScreen && !lbScreen.classList.contains("hidden")) {
            lbScreen.classList.add("hidden");
            if (this.state === "leaderboard_in_game") {
                this.state = "playing";
            }
            return true;
        }
        const feedbackScreen = document.getElementById("screen-feedback");
        if (feedbackScreen && !feedbackScreen.classList.contains("hidden")) {
            feedbackScreen.classList.add("hidden");
            return true;
        }
        const adConsentScreen = document.getElementById("screen-ad-consent");
        if (adConsentScreen && !adConsentScreen.classList.contains("hidden")) {
            adConsentScreen.classList.add("hidden");
            return true;
        }
        const privacyScreen = document.getElementById("screen-privacy");
        if (privacyScreen && !privacyScreen.classList.contains("hidden")) {
            privacyScreen.classList.add("hidden");
            return true;
        }
        const termsScreen = document.getElementById("screen-terms");
        if (termsScreen && !termsScreen.classList.contains("hidden")) {
            termsScreen.classList.add("hidden");
            return true;
        }
        const firstConsentScreen = document.getElementById("screen-first-consent");
        if (firstConsentScreen && !firstConsentScreen.classList.contains("hidden")) {
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(40);
            }
            return true;
        }
        const act2LockedScreen = document.getElementById("screen-act2-locked");
        if (act2LockedScreen && !act2LockedScreen.classList.contains("hidden")) {
            act2LockedScreen.classList.add("hidden");
            return true;
        }
        const act2CelScreen = document.getElementById("screen-act2-celebration");
        if (act2CelScreen && !act2CelScreen.classList.contains("hidden")) {
            const stayBtn = document.getElementById("btn-close-act2-celebration");
            if (stayBtn) {
                stayBtn.click();
            } else {
                this.stopAct2CelebrationAnim();
                act2CelScreen.classList.add("hidden");
            }
            return true;
        }
        const trollScreen = document.getElementById("screen-troll");
        if (trollScreen && !trollScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-troll");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const langScreen = document.getElementById("screen-language");
        if (langScreen && !langScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-lang");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const profileScreen = document.getElementById("screen-profile");
        if (profileScreen && !profileScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-profile");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const settingsScreen = document.getElementById("screen-settings");
        if (settingsScreen && !settingsScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-settings");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const charScreen = document.getElementById("screen-character");
        if (charScreen && !charScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-character");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const custScreen = document.getElementById("screen-customize");
        if (custScreen && !custScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-customize");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const tournScreen = document.getElementById("screen-tournament-reward");
        if (tournScreen && !tournScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-tournament-x");
            if (closeBtn) closeBtn.click();
            else tournScreen.classList.add("hidden");
            return true;
        }
        const shopScreen = document.getElementById("screen-shop");
        if (shopScreen && !shopScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-shop");
            if (closeBtn) closeBtn.click();
            return true;
        }
        const whatsNewScreen = document.getElementById("screen-whats-new");
        if (whatsNewScreen && !whatsNewScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-whats-new-x");
            if (closeBtn) closeBtn.click();
            else whatsNewScreen.classList.add("hidden");
            return true;
        }
        const updateScreen = document.getElementById("screen-update");
        if (updateScreen && !updateScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-update-x");
            if (closeBtn) closeBtn.click();
            else updateScreen.classList.add("hidden");
            return true;
        }
        const tutorialScreen = document.getElementById("screen-tutorial");
        if (tutorialScreen && !tutorialScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-tutorial-x");
            if (closeBtn) closeBtn.click();
            else tutorialScreen.classList.add("hidden");
            return true;
        }
        const rateScreen = document.getElementById("screen-rate-app");
        if (rateScreen && !rateScreen.classList.contains("hidden")) {
            const closeBtn = document.getElementById("btn-close-rate-x");
            if (closeBtn) closeBtn.click();
            else rateScreen.classList.add("hidden");
            return true;
        }
        const tvIntroScreen = document.getElementById("screen-tv-pad-intro");
        if (tvIntroScreen && !tvIntroScreen.classList.contains("hidden")) {
            if (window.MarinextTvPad && typeof window.MarinextTvPad.closeIntroShowcase === "function") {
                window.MarinextTvPad.closeIntroShowcase(false);
            } else {
                tvIntroScreen.classList.add("hidden");
            }
            return true;
        }
        const tvPadScreen = document.getElementById("screen-tv-pad");
        if (tvPadScreen && !tvPadScreen.classList.contains("hidden")) {
            if (window.MarinextTvPad && typeof window.MarinextTvPad.closeHostModal === "function") {
                window.MarinextTvPad.closeHostModal();
            } else {
                tvPadScreen.classList.add("hidden");
            }
            return true;
        }
        const mobilePadScreen = document.getElementById("screen-mobile-pad");
        if (mobilePadScreen && !mobilePadScreen.classList.contains("hidden")) {
            if (window.MarinextTvPad && typeof window.MarinextTvPad.closeMobileControllerModal === "function") {
                window.MarinextTvPad.closeMobileControllerModal();
            } else {
                mobilePadScreen.classList.add("hidden");
            }
            return true;
        }
        if (this.state === "playing") {
            this.pauseGame();
            return true;
        }
        if (this.state === "paused") {
            this.resumeGame();
            return true;
        }
        return false;
    }

    setupInputs() {
        this.activeTouches = new Map();
        this.keysHeld = { left: false, right: false, jump: false };
        this.externalHeld = { left: false, right: false, jump: false };
        this.activeMouseBtn = null;

        window.addEventListener("blur", () => {
            this.resetInputs();
            if (window.sfx && typeof window.sfx.suspendAudio === "function") {
                window.sfx.suspendAudio();
            }
        });
        window.addEventListener("focus", () => {
            if (!document.hidden && window.sfx && typeof window.sfx.resumeAudio === "function") {
                window.sfx.resumeAudio();
            }
        });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.resetInputs();
                if (this.state === "playing") {
                    this.pauseGame();
                }
                if (window.sfx && typeof window.sfx.suspendAudio === "function") {
                    window.sfx.suspendAudio();
                }
            } else {
                if (window.sfx && typeof window.sfx.resumeAudio === "function") {
                    window.sfx.resumeAudio();
                }
                this.requestResumeUpdateCheck(350);
            }
        });
        // Prevent Android long-press contextmenu from interrupting held touch buttons!
        window.addEventListener("contextmenu", (e) => {
            if (e && typeof e.preventDefault === "function") {
                e.preventDefault();
            }
        }, { passive: false });

        // Android Hardware Back Button & Capacitor Back Event Compliance
        document.addEventListener("backbutton", (e) => {
            if (this.handleBackAction()) {
                if (e && typeof e.preventDefault === "function") e.preventDefault();
            }
        }, false);

        const syncInputState = () => {
            let touchLeft = false;
            let touchRight = false;
            let touchJump = false;
            let touchFire = false;

            for (const role of this.activeTouches.values()) {
                if (role === "left") touchLeft = true;
                else if (role === "right") touchRight = true;
                else if (role === "jump") touchJump = true;
                else if (role === "fire") touchFire = true;
            }

            if (this.activeMouseBtn === "left") touchLeft = true;
            else if (this.activeMouseBtn === "right") touchRight = true;
            else if (this.activeMouseBtn === "jump") touchJump = true;
            else if (this.activeMouseBtn === "fire") touchFire = true;

            this.input.left = Boolean(touchLeft || this.keysHeld.left || (this.externalHeld && this.externalHeld.left));
            this.input.right = Boolean(touchRight || this.keysHeld.right || (this.externalHeld && this.externalHeld.right));
            this.input.jumpHeld = Boolean(touchJump || this.keysHeld.jump || (this.externalHeld && this.externalHeld.jump));

            const leftBtn = document.getElementById("touch-left");
            const rightBtn = document.getElementById("touch-right");
            const jumpBtn = document.getElementById("touch-jump");
            const fireBtn = document.getElementById("touch-fire");

            if (leftBtn) leftBtn.classList.toggle("pressed", touchLeft);
            if (rightBtn) rightBtn.classList.toggle("pressed", touchRight);
            if (jumpBtn) jumpBtn.classList.toggle("pressed", touchJump);
            if (fireBtn) {
                const canFire = Boolean(this.player && this.player.hasFire);
                fireBtn.classList.toggle("pressed", Boolean(touchFire && canFire));
            }
        };

        this.setExternalControllerHeld = (left, right, jump) => {
            const nl = Boolean(left);
            const nr = Boolean(right);
            const nj = Boolean(jump);
            if (this.externalHeld.left !== nl || this.externalHeld.right !== nr || this.externalHeld.jump !== nj) {
                this.externalHeld.left = nl;
                this.externalHeld.right = nr;
                this.externalHeld.jump = nj;
                syncInputState();
            }
        };

        window.addEventListener("keydown", (e) => {
            if (document.activeElement && document.activeElement.tagName === "INPUT") {
                return;
            }
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
                e.preventDefault();
            }
            const gameplayFocused = this.state === "playing" && (!window.MarinextTV || typeof window.MarinextTV.isGameplayActive !== "function" || window.MarinextTV.isGameplayActive());
            if (gameplayFocused) {
                if (e.code === "KeyA" || e.code === "ArrowLeft") {
                    this.keysHeld.left = true;
                    syncInputState();
                }
                if (e.code === "KeyD" || e.code === "ArrowRight") {
                    this.keysHeld.right = true;
                    syncInputState();
                }
                if (e.code === "KeyW" || e.code === "ArrowUp" || e.code === "Space") {
                    if (!this.input.jumpHeld) this.input.jumpPressed = true;
                    this.keysHeld.jump = true;
                    syncInputState();
                }
                if (e.code === "KeyX" || e.code === "KeyF" || e.code === "KeyZ") {
                    if (this.player && this.player.hasFire) {
                        this.input.firePressed = true;
                    }
                }
                if (e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyK" || e.code === "KeyC") {
                    if (this.player && this.isAbilityUnlocked("dash")) {
                        this.player.tryDash(this);
                    } else if ((e.code === "ShiftLeft" || e.code === "ShiftRight") && this.player && this.player.hasFire) {
                        this.input.firePressed = true;
                    }
                }
                if (e.code === "KeyS" || e.code === "ArrowDown") {
                    if (this.player) this.player.tryGroundSlam(this);
                }
                if (e.code === "KeyQ" || e.code === "KeyE") {
                    this.activateTimeSlow();
                }
            }
            if (e.code === "Escape") {
                this.handleBackAction();
                return;
            }
            if (e.code === "KeyP") {
                if (this.state === "playing") this.pauseGame();
                else if (this.state === "paused") this.resumeGame();
            }
        });

        window.addEventListener("keyup", (e) => {
            if (e.code === "KeyA" || e.code === "ArrowLeft" || e.key === "a" || e.key === "A" || e.key === "ArrowLeft") {
                this.keysHeld.left = false;
            }
            if (e.code === "KeyD" || e.code === "ArrowRight" || e.key === "d" || e.key === "D" || e.key === "ArrowRight") {
                this.keysHeld.right = false;
            }
            if (e.code === "KeyW" || e.code === "ArrowUp" || e.code === "Space" || e.key === "w" || e.key === "W" || e.key === "ArrowUp" || e.key === " ") {
                this.keysHeld.jump = false;
            }
            syncInputState();
        });

        // True Multi-Touch Controller (Independent tracking per touch.identifier so holding Right + tapping Jump never cancels Right)
        const buttonRoleMap = [
            { id: "touch-left", role: "left" },
            { id: "touch-right", role: "right" },
            { id: "touch-jump", role: "jump" },
            { id: "touch-fire", role: "fire" }
        ];

        const triggerRoleDown = (role) => {
            if (role === "jump") {
                this.input.jumpPressed = true;
            } else if (role === "fire") {
                if (this.player && this.player.hasFire) {
                    this.input.firePressed = true;
                }
            }
        };

        buttonRoleMap.forEach(({ id, role }) => {
            const btn = document.getElementById(id);
            if (!btn) return;

            btn.addEventListener("touchstart", (e) => {
                if (e.cancelable) e.preventDefault();
                e.stopPropagation();
                if (role === "fire" && (!this.player || !this.player.hasFire)) {
                    this.syncFireButtonUI();
                    return;
                }
                for (let i = 0; i < e.changedTouches.length; i++) {
                    const t = e.changedTouches[i];
                    this.activeTouches.set(t.identifier, role);
                }
                triggerRoleDown(role);
                syncInputState();
            }, { passive: false });

            // Desktop mouse fallback (only for mouse, never interferes with touch)
            btn.addEventListener("mousedown", (e) => {
                if (e.button !== 0) return;
                e.preventDefault();
                if (role === "fire" && (!this.player || !this.player.hasFire)) {
                    this.syncFireButtonUI();
                    return;
                }
                this.activeMouseBtn = role;
                triggerRoleDown(role);
                syncInputState();
            });
        });

        const handleGlobalTouchMove = (e) => {
            if (this.activeTouches.size === 0) return;
            const leftEl = document.getElementById("touch-left");
            const rightEl = document.getElementById("touch-right");
            const leftRect = leftEl ? leftEl.getBoundingClientRect() : null;
            const rightRect = rightEl ? rightEl.getBoundingClientRect() : null;

            for (let i = 0; i < e.changedTouches.length; i++) {
                const t = e.changedTouches[i];
                const currentRole = this.activeTouches.get(t.identifier);
                if (!currentRole) continue;

                // Allow smooth thumb slide between Left and Right D-pad buttons while keeping held state even if thumb drifts slightly outside button bounds
                if (currentRole === "left" || currentRole === "right") {
                    if (leftRect && t.clientX >= leftRect.left - 12 && t.clientX <= leftRect.right + 8 && t.clientY >= leftRect.top - 24 && t.clientY <= leftRect.bottom + 24) {
                        this.activeTouches.set(t.identifier, "left");
                    } else if (rightRect && t.clientX >= rightRect.left - 8 && t.clientX <= rightRect.right + 12 && t.clientY >= rightRect.top - 24 && t.clientY <= rightRect.bottom + 24) {
                        this.activeTouches.set(t.identifier, "right");
                    }
                }
            }
            syncInputState();
        };

        const handleGlobalTouchEnd = (e) => {
            if (this.activeTouches.size === 0) return;
            for (let i = 0; i < e.changedTouches.length; i++) {
                const t = e.changedTouches[i];
                this.activeTouches.delete(t.identifier);
            }
            // Reconcile against remaining active screen touches
            if (e.touches) {
                const stillAlive = new Set();
                for (let i = 0; i < e.touches.length; i++) {
                    stillAlive.add(e.touches[i].identifier);
                }
                for (const key of Array.from(this.activeTouches.keys())) {
                    if (!stillAlive.has(key)) {
                        this.activeTouches.delete(key);
                    }
                }
            }
            syncInputState();
        };

        window.addEventListener("touchmove", handleGlobalTouchMove, { passive: true });
        window.addEventListener("touchend", handleGlobalTouchEnd, { passive: true });
        window.addEventListener("touchcancel", handleGlobalTouchEnd, { passive: true });
        window.addEventListener("pointercancel", handleGlobalTouchEnd, { passive: true });

        window.addEventListener("mouseup", () => {
            if (this.activeMouseBtn !== null) {
                this.activeMouseBtn = null;
                syncInputState();
            }
        });

        [
            { id: "touch-dash", fn: () => this.player && this.player.tryDash(this) },
            { id: "touch-slam", fn: () => this.player && this.player.tryGroundSlam(this) },
            { id: "touch-timeslow", fn: () => this.activateTimeSlow() }
        ].forEach(({ id, fn }) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener("touchstart", (e) => {
                if (e.cancelable) e.preventDefault();
                e.stopPropagation();
                if (el.disabled || el.classList.contains("ability-locked")) return;
                fn();
                this.syncAbilityTouchButtonsUI(true);
            }, { passive: false });
            el.addEventListener("mousedown", (e) => {
                if (e.button !== 0) return;
                e.preventDefault();
                if (el.disabled || el.classList.contains("ability-locked")) return;
                fn();
                this.syncAbilityTouchButtonsUI(true);
            });
        });
    }

    setupUI() {
        document.getElementById("btn-play-level").addEventListener("click", () => {
            window.sfx.init();
            this.isTrollMode = false;
            if (this.isAct2Mode) {
                if (this.isLevelLockedByTvDemo(this.selectedAct2Level, false, true)) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: 101 + this.selectedAct2Level, source: "play_btn" });
                    }
                    this.openVipStore("tv_level_gate");
                    return;
                }
                this.startLevel(this.selectedAct2Level, false, true);
            } else {
                if (this.isLevelLockedByTvDemo(this.selectedLevel, false, false)) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: this.selectedLevel + 1, source: "play_btn" });
                    }
                    this.openVipStore("tv_level_gate");
                    return;
                }
                this.startCampaignLevelWithFirstTutorial(this.selectedLevel);
            }
        });

        document.getElementById("btn-unlock-all").addEventListener("click", () => {
            this.unlockedLevels = 100;
            this.walletCoins += 500;
            this.walletEmeralds += 50;
            this.walletGoldCoins = (this.walletGoldCoins || 0) + 600;
            this.saveProgress();
            window.sfx.emerald();
            this.updateMapUI();
        });

        // Open Character Change Studio (Coin 🪙 - Realistic Outfits & Distinct Faces)
        const openCharacterHandler = () => {
            this.resetInputs();
            window.sfx.coin();
            if (this.state === "victory" || this.state === "gameover" || this.state === "paused") {
                this._studioReturnModalState = this.state;
            } else {
                this._studioReturnModalState = null;
                if (this.state === "playing") {
                    this.state = "character_in_game";
                }
            }
            this.openCharacterStudio();
        };
        ["btn-open-character", "btn-character-main", "btn-hud-character", "map-goldcoin-pill"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener("click", openCharacterHandler);
        });

        document.querySelectorAll("#char-filter-tabs .char-filter-tab").forEach((tabBtn) => {
            tabBtn.addEventListener("click", () => {
                window.sfx.coin();
                this.activeCharFilter = tabBtn.getAttribute("data-char-filter") || "all";
                document.querySelectorAll("#char-filter-tabs .char-filter-tab").forEach((b) => {
                    b.classList.toggle("active", b === tabBtn);
                });
                const cg = document.getElementById("char-items-container");
                if (cg) cg.scrollTop = 0;
                this.renderCharacterItems();
                this.ensureActiveStudioTabVisible("#char-filter-tabs");
            });
        });

        this.setupStudioScrollHints();

        const closeInsufficientModal = () => {
            window.sfx.coin();
            const m = document.getElementById("screen-insufficient-balance");
            if (m) m.classList.add("hidden");
        };
        const btnInsuffCancel = document.getElementById("btn-insuff-cancel") || document.getElementById("btn-insufficient-cancel");
        if (btnInsuffCancel) btnInsuffCancel.addEventListener("click", closeInsufficientModal);
        const btnInsuffCloseX = document.getElementById("btn-insuff-close-x") || document.getElementById("btn-close-insufficient-x");
        if (btnInsuffCloseX) btnInsuffCloseX.addEventListener("click", closeInsufficientModal);
        const insuffOverlay = document.getElementById("screen-insufficient-balance");
        if (insuffOverlay) {
            insuffOverlay.addEventListener("click", (e) => {
                if (e.target === insuffOverlay) closeInsufficientModal();
            });
        }

        const closeCharacterHandler = () => {
            const modal = document.getElementById("screen-character");
            if (modal) modal.classList.add("hidden");
            if (this.player) {
                const upg = this.getPlayerUpgrades();
                this.player.heroCharId = this.equippedHeroChar || "default";
                this.player.maxHp = 3 + upg.extraHearts;
                this.player.hp = Math.min(this.player.maxHp, Math.max(this.player.hp, 3));
                this.player.maxJumps = 2 + (upg.extraJumps || 0);
                this.player.speedBonus = upg.speedBonus || 0;
                this.player.airControlBonus = upg.airControlBonus || 0;
                this.player.jumpMult = upg.jumpMult || 1;
                this.player.hasGlide = Boolean(upg.hasGlide);
                this.player.invulnBonus = upg.invulnBonus || 0;
                this.player.fireCooldownMax = upg.fireCooldownMax || 22;
                this.player.hasMagnet = Boolean(upg.hasMagnet);
                this.player.magnetRadius = upg.magnetRadius || 175;
                this.player.scoreMult = upg.scoreMult || 1;
                this.player.coinBonusChance = upg.coinBonusChance || 0;
                if (upg.startShield) this.player.hasShield = true;
                if (upg.startFire) this.player.hasFire = true;
                this.syncFireButtonUI();
            }
            const retModalState = this._studioReturnModalState;
            this._studioReturnModalState = null;
            if (retModalState === "victory" || retModalState === "gameover" || retModalState === "paused") {
                this.state = retModalState;
                const modalScreen = document.getElementById("screen-modal");
                if (modalScreen) modalScreen.classList.remove("hidden");
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(35);
                }
            } else if (this.state === "character_in_game") {
                this.state = "playing";
                this.updateHUD();
            } else {
                this.updateMapUI();
            }
        };
        const btnCloseChar = document.getElementById("btn-close-character");
        if (btnCloseChar) btnCloseChar.addEventListener("click", closeCharacterHandler);
        const btnCloseCharX = document.getElementById("btn-close-character-x");
        if (btnCloseCharX) btnCloseCharX.addEventListener("click", closeCharacterHandler);

        // 🎬 Google AdMob Smart Rewarded Ad Buttons (Chest, Revive, 2x Victory Bonus)
        const btnAdChestChar = document.getElementById("btn-ad-chest-char");
        if (btnAdChestChar) {
            btnAdChestChar.addEventListener("click", () => this.claimChestRewardWithAd());
        }
        const btnAdChestCust = document.getElementById("btn-ad-chest-cust");
        if (btnAdChestCust) {
            btnAdChestCust.addEventListener("click", () => this.claimChestRewardWithAd());
        }
        const btnAdRevive = document.getElementById("btn-ad-revive");
        if (btnAdRevive) {
            btnAdRevive.addEventListener("click", () => this.revivePlayerWithAd());
        }
        const btnAdTimeExt = document.getElementById("btn-ad-time-ext");
        if (btnAdTimeExt) {
            btnAdTimeExt.addEventListener("click", () => this.extendLevelTimeWithAd());
        }
        const btnAdDouble = document.getElementById("btn-ad-double");
        if (btnAdDouble) {
            btnAdDouble.addEventListener("click", () => this.doubleVictoryRewardsWithAd());
        }
        const btnAdBossPowerup = document.getElementById("btn-ad-boss-powerup");
        if (btnAdBossPowerup) {
            btnAdBossPowerup.addEventListener("click", () => this.claimBossPowerUpWithAd());
        }

        // Open Character Customization Studio from any Customize button (Map, HUD, or Modal)
        const openCustomizeHandler = () => {
            this.resetInputs();
            window.sfx.emerald();
            if (this.state === "victory" || this.state === "gameover" || this.state === "paused") {
                this._studioReturnModalState = this.state;
            } else {
                this._studioReturnModalState = null;
                if (this.state === "playing") {
                    this.state = "customizing_in_game";
                }
            }
            this.openCustomizeStudio();
        };
        const btnOpenCustomizeEl = document.getElementById("btn-open-customize");
        if (btnOpenCustomizeEl) btnOpenCustomizeEl.addEventListener("click", openCustomizeHandler);
        const btnCustomizeMainEl = document.getElementById("btn-customize-main");
        if (btnCustomizeMainEl) btnCustomizeMainEl.addEventListener("click", openCustomizeHandler);
        const hudCustBtn = document.getElementById("btn-hud-customize");
        if (hudCustBtn) hudCustBtn.addEventListener("click", openCustomizeHandler);
        const hudEmeraldBox = document.getElementById("hud-emerald-box");
        if (hudEmeraldBox) hudEmeraldBox.addEventListener("click", openCustomizeHandler);
        const mapEmeraldPill = document.getElementById("map-emerald-pill");
        if (mapEmeraldPill) mapEmeraldPill.addEventListener("click", openCustomizeHandler);

        document.getElementById("btn-modal-customize").addEventListener("click", () => {
            this._studioReturnModalState = (this.state === "victory" || this.state === "gameover" || this.state === "paused") ? this.state : null;
            document.getElementById("screen-modal").classList.add("hidden");
            if (!this._studioReturnModalState) {
                this.state = "customizing_in_game";
            }
            this.openCustomizeStudio();
        });

        const closeCustomizeHandler = () => {
            if (this.previewDummy) {
                this.previewDummy.previewFx = null;
                this.previewDummy.previewCustCategory = null;
            }
            document.getElementById("screen-customize").classList.add("hidden");
            // Apply changes live if player exists!
            if (this.player) {
                this.player.skinId = this.equippedSkin;
                this.player.helmetId = this.equippedHelmet;
                this.player.backGearId = this.equippedBackGear;
                this.player.visorId = this.equippedVisor;
                this.player.auraId = this.equippedAura;
                this.player.capeColor = this.equippedCape;
                this.player.heroCharId = this.equippedHeroChar || "default";
                const upg = this.getPlayerUpgrades();
                this.player.maxHp = 3 + upg.extraHearts;
                this.player.hp = Math.min(this.player.maxHp, Math.max(this.player.hp, 3));
                this.player.maxJumps = 2 + (upg.extraJumps || 0);
                this.player.speedBonus = upg.speedBonus || 0;
                this.player.airControlBonus = upg.airControlBonus || 0;
                this.player.jumpMult = upg.jumpMult || 1;
                this.player.hasGlide = Boolean(upg.hasGlide);
                this.player.invulnBonus = upg.invulnBonus || 0;
                this.player.fireCooldownMax = upg.fireCooldownMax || 22;
                this.player.hasMagnet = Boolean(upg.hasMagnet);
                this.player.magnetRadius = upg.magnetRadius || 175;
                this.player.scoreMult = upg.scoreMult || 1;
                this.player.coinBonusChance = upg.coinBonusChance || 0;
                if (upg.startShield) this.player.hasShield = true;
                if (upg.startFire) this.player.hasFire = true;
                this.syncFireButtonUI();
            }
            const retModalState = this._studioReturnModalState;
            this._studioReturnModalState = null;
            if (retModalState === "victory" || retModalState === "gameover" || retModalState === "paused") {
                this.state = retModalState;
                const modalScreen = document.getElementById("screen-modal");
                if (modalScreen) modalScreen.classList.remove("hidden");
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(35);
                }
            } else if (this.state === "customizing_in_game") {
                this.state = "playing";
                this.updateHUD();
            } else {
                this.updateMapUI();
            }
        };
        document.getElementById("btn-close-customize").addEventListener("click", closeCustomizeHandler);
        const btnCloseCustX = document.getElementById("btn-close-customize-x");
        if (btnCloseCustX) btnCloseCustX.addEventListener("click", closeCustomizeHandler);

        document.querySelectorAll("#screen-customize .cust-tab").forEach((tabBtn) => {
            tabBtn.addEventListener("click", () => {
                document.querySelectorAll("#screen-customize .cust-tab").forEach((b) => b.classList.remove("active"));
                tabBtn.classList.add("active");
                this.activeCustTab = tabBtn.getAttribute("data-tab");
                window.sfx.coin();
                const kg = document.getElementById("cust-items-container");
                if (kg) kg.scrollTop = 0;
                this.renderCustomizeItems();
                this.ensureActiveStudioTabVisible("#screen-customize .cust-tabs");
            });
        });

        document.getElementById("btn-open-shop").addEventListener("click", () => {
            window.sfx.coin();
            this.openShop();
        });
        const mapCrystalPill = document.getElementById("map-crystal-pill");
        if (mapCrystalPill) {
            mapCrystalPill.addEventListener("click", () => {
                window.sfx.coin();
                this.openShop();
            });
        }

        const closeShopHandler = () => {
            document.getElementById("screen-shop").classList.add("hidden");
            const retModalState = this._studioReturnModalState;
            this._studioReturnModalState = null;
            if (retModalState === "victory" || retModalState === "gameover" || retModalState === "paused") {
                this.state = retModalState;
                const modalScreen = document.getElementById("screen-modal");
                if (modalScreen) modalScreen.classList.remove("hidden");
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(35);
                }
            } else {
                this.updateMapUI();
            }
        };
        document.getElementById("btn-close-shop").addEventListener("click", closeShopHandler);
        const btnCloseShopX = document.getElementById("btn-close-shop-x");
        if (btnCloseShopX) btnCloseShopX.addEventListener("click", closeShopHandler);

        document.getElementById("btn-pause").addEventListener("click", () => {
            if (this.state === "playing") {
                this.pauseGame();
            } else if (this.state === "victory" || this.state === "gameover") {
                const modalScreen = document.getElementById("screen-modal");
                if (modalScreen && modalScreen.classList.contains("hidden")) {
                    modalScreen.classList.remove("hidden");
                    if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                        window.MarinextTV.scheduleFocusSync(35);
                    }
                }
            }
        });

        const btnToggleGuide = document.getElementById("btn-toggle-guide");
        if (btnToggleGuide) {
            btnToggleGuide.addEventListener("click", (e) => {
                window.sfx.coin();
                this.guideHidden = !this.guideHidden;
                try {
                    localStorage.setItem("marinext_guide_hidden", this.guideHidden ? "1" : "0");
                } catch (err) {}
                this.updateGuideToggleUI();
                if (e && e.currentTarget && typeof e.currentTarget.blur === "function") {
                    e.currentTarget.blur();
                }
            });
        }

        document.getElementById("btn-mute").addEventListener("click", (e) => {
            const muted = window.sfx.toggleMute();
            e.currentTarget.textContent = muted ? "🔇" : "🔊";
            this.updateSettingsUI();
        });

        // Settings Menu (Gear Button ⚙️)
        const openSettingsHandler = () => {
            this.resetInputs();
            window.sfx.coin();
            if (this.state === "playing") {
                this.state = "settings_in_game";
            }
            this.updateSettingsUI();
            document.getElementById("screen-settings").classList.remove("hidden");
            this.startGamepadDiagnosticsPolling();
        };
        const btnHudSettings = document.getElementById("btn-hud-settings");
        if (btnHudSettings) btnHudSettings.addEventListener("click", openSettingsHandler);
        const btnMapSettings = document.getElementById("btn-map-settings");
        if (btnMapSettings) btnMapSettings.addEventListener("click", openSettingsHandler);

        document.getElementById("btn-toggle-sfx").addEventListener("click", () => {
            window.sfx.toggleSfx();
            this.updateSettingsUI();
        });

        document.getElementById("btn-toggle-music").addEventListener("click", () => {
            window.sfx.toggleMusic();
            this.updateSettingsUI();
        });

        const btnToggleFps = document.getElementById("btn-toggle-fps");
        if (btnToggleFps) {
            btnToggleFps.addEventListener("click", () => {
                window.sfx.coin();
                if (this.targetFps === "auto") this.targetFps = 120;
                else if (this.targetFps === 120) this.targetFps = 60;
                else if (this.targetFps === 60) this.targetFps = 30;
                else this.targetFps = "auto";
                const numFps = this.getNumericTargetFps();
                this.frameInterval = 1000 / numFps;
                this.currentFps = numFps;
                try {
                    localStorage.setItem("marinext_target_fps", String(this.targetFps));
                } catch (e) {}
                this.updateSettingsUI();
            });
        }

        const btnToggleQuality = document.getElementById("btn-toggle-quality");
        if (btnToggleQuality) {
            btnToggleQuality.addEventListener("click", () => {
                window.sfx.coin();
                const order = ["auto", "lite", "balanced", "ultra"];
                const idx = order.indexOf(this.qualityMode || "auto");
                this.qualityMode = order[(idx + 1) % order.length];
                try {
                    localStorage.setItem("marinext_quality_mode", this.qualityMode);
                } catch (e) {}
                this.applyPerformanceProfile(true);
                this.resizeCanvas();
                this.updateSettingsUI();
            });
        }

        const touchScaleSlider = document.getElementById("settings-touch-scale-slider");
        if (touchScaleSlider) {
            touchScaleSlider.addEventListener("input", () => {
                this.applyTouchControlsScale(touchScaleSlider.value, true);
            });
            touchScaleSlider.addEventListener("change", () => {
                this.applyTouchControlsScale(touchScaleSlider.value, true);
            });
        }
        const btnTouchScaleReset = document.getElementById("btn-settings-touch-scale-reset");
        if (btnTouchScaleReset) {
            btnTouchScaleReset.addEventListener("click", () => {
                window.sfx.coin();
                this.applyTouchControlsScale(100, true);
            });
        }

        const btnToggleTvAssist = document.getElementById("btn-toggle-tv-assist");
        if (btnToggleTvAssist) {
            btnToggleTvAssist.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTV && typeof window.MarinextTV.cycleTvRemoteAssistMode === "function") {
                    window.MarinextTV.cycleTvRemoteAssistMode();
                }
                this.updateSettingsUI();
            });
        }

        const btnToggleGamepadAb = document.getElementById("btn-toggle-gamepad-ab");
        if (btnToggleGamepadAb) {
            btnToggleGamepadAb.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTV && typeof window.MarinextTV.cycleGamepadAbSwap === "function") {
                    window.MarinextTV.cycleGamepadAbSwap();
                }
                this.syncInputModeHUD();
                this.updateSettingsUI();
            });
        }

        const openTvPadModal = () => {
            window.sfx.coin();
            if (typeof this.cancelRatePromptTimer === "function") {
                if (this._pendingVipExpiryFinalize) {
            this.finalizePendingVipExpiry();
        } else if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
            this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
        }
        this.cancelRatePromptTimer();
            }
            const settingsModal = document.getElementById("screen-settings");
            if (settingsModal && !settingsModal.classList.contains("hidden")) {
                settingsModal.classList.add("hidden");
                if (this.state === "settings_in_game") {
                    this.state = "playing";
                }
            }
            if (window.MarinextTvPad && typeof window.MarinextTvPad.openHostModal === "function") {
                window.MarinextTvPad.openHostModal();
            }
        };
        const btnMapTvPad = document.getElementById("btn-map-tv-pad");
        if (btnMapTvPad) btnMapTvPad.addEventListener("click", openTvPadModal);
        const btnSettingsTvPad = document.getElementById("btn-settings-tv-pad");
        if (btnSettingsTvPad) btnSettingsTvPad.addEventListener("click", openTvPadModal);
        const btnModalTvPad = document.getElementById("btn-modal-tv-pad");
        if (btnModalTvPad) {
            btnModalTvPad.addEventListener("click", () => {
                if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                    window.MarinextAnalytics.logEvent("tv_pad_modal_opened", {
                        source: "modal_" + (this._isTimeExpiredModal ? "time_expired" : (this.state || "gameover"))
                    });
                }
                openTvPadModal();
            });
        }
        const btnCloseTvPadX = document.getElementById("btn-close-tv-pad-x");
        if (btnCloseTvPadX) {
            btnCloseTvPadX.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.closeHostModal();
            });
        }
        const btnTvPadNewCode = document.getElementById("btn-tv-pad-newcode");
        if (btnTvPadNewCode) {
            btnTvPadNewCode.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.startHostSession();
            });
        }
        const btnTvPadDisconnect = document.getElementById("btn-tv-pad-disconnect");
        if (btnTvPadDisconnect) {
            btnTvPadDisconnect.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.stopHostSession(true);
            });
        }
        const btnTvPadShowGuide = document.getElementById("btn-tv-pad-show-guide");
        if (btnTvPadShowGuide) {
            btnTvPadShowGuide.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) {
                    window.MarinextTvPad.closeHostModal();
                    window.MarinextTvPad.openIntroShowcase();
                }
            });
        }
        const btnTvIntroConnect = document.getElementById("btn-tv-intro-connect");
        if (btnTvIntroConnect) {
            btnTvIntroConnect.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) {
                    window.MarinextTvPad.closeIntroShowcase(false);
                    window.MarinextTvPad.openHostModal();
                }
            });
        }
        const btnTvIntroSkip = document.getElementById("btn-tv-intro-skip");
        if (btnTvIntroSkip) {
            btnTvIntroSkip.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.closeIntroShowcase(false);
            });
        }
        const btnTvIntroHide = document.getElementById("btn-tv-intro-hide");
        if (btnTvIntroHide) {
            btnTvIntroHide.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.closeIntroShowcase(true);
            });
        }
        document.querySelectorAll(".tv-intro-dot").forEach((dotEl) => {
            dotEl.addEventListener("click", () => {
                if (window.MarinextTvPad) {
                    window.MarinextTvPad.setIntroStage(Number(dotEl.getAttribute("data-intro-step")) || 1);
                }
            });
        });

        const btnSettingsMobilePad = document.getElementById("btn-settings-mobile-pad");
        if (btnSettingsMobilePad) {
            btnSettingsMobilePad.addEventListener("click", () => {
                window.sfx.coin();
                const settingsModal = document.getElementById("screen-settings");
                if (settingsModal && !settingsModal.classList.contains("hidden")) {
                    settingsModal.classList.add("hidden");
                    if (this.state === "settings_in_game") this.state = "playing";
                }
                if (window.MarinextTvPad) window.MarinextTvPad.openMobileControllerModal();
            });
        }
        const btnCloseMobilePadX = document.getElementById("btn-close-mobile-pad-x");
        if (btnCloseMobilePadX) {
            btnCloseMobilePadX.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.closeMobileControllerModal();
            });
        }
        const btnMpadDisconnect = document.getElementById("btn-mpad-disconnect");
        if (btnMpadDisconnect) {
            btnMpadDisconnect.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.disconnectMobileClient(true, "", { manual: true });
            });
        }
        const btnMpadConnect = document.getElementById("btn-mpad-connect");
        const mpadPinInput = document.getElementById("mpad-pin-input");
        if (btnMpadConnect && mpadPinInput) {
            btnMpadConnect.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextTvPad) window.MarinextTvPad.connectMobileClient(mpadPinInput.value);
            });
            mpadPinInput.addEventListener("keydown", (e) => {
                if (e.key === "Enter" && window.MarinextTvPad) {
                    window.MarinextTvPad.connectMobileClient(mpadPinInput.value);
                }
            });
        }
        const btnMpadMenuToggle = document.getElementById("btn-mpad-menu-toggle");
        if (btnMpadMenuToggle) {
            btnMpadMenuToggle.addEventListener("click", () => {
                if (window.MarinextTvPad && typeof window.MarinextTvPad.toggleMobileMenuPad === "function") {
                    window.MarinextTvPad.toggleMobileMenuPad();
                } else {
                    const strip = document.getElementById("mpad-menu-strip");
                    if (strip) strip.classList.toggle("hidden");
                }
            });
        }

        const btnToggleChannel = document.getElementById("btn-toggle-channel");
        if (btnToggleChannel) {
            btnToggleChannel.addEventListener("click", () => {
                window.sfx.coin();
                let curTrack = "";
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getBuildTrack === "function") {
                    try {
                        const nat = window.MarinextCloudBridge.getBuildTrack();
                        if (nat) curTrack = nat;
                    } catch (e) {}
                }
                if (!curTrack) {
                    curTrack = localStorage.getItem("marinext_test_track") || "production";
                }

                // Cycle: internal -> alpha -> production -> internal
                let nextTrack = "internal";
                if (curTrack === "internal") nextTrack = "alpha";
                else if (curTrack === "alpha") nextTrack = "production";
                else nextTrack = "internal";

                try {
                    localStorage.setItem("marinext_test_track", nextTrack);
                } catch (e) {}
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setBuildTrack === "function") {
                    try {
                        window.MarinextCloudBridge.setBuildTrack(nextTrack);
                    } catch (e) {}
                }

                if (!this.hasVipPass()) {
                    this.reinitAdMobForCurrentTrack();
                }
                this.updateSettingsUI();
                this.cloudLeaderboardEntries = [];
                this.fetchLiveCloudLeaderboard();
                this.syncLeaderboardToPlayGames();
                this.checkAppUpdateOnStartup({ force: true });
            });
        }

        // 🤫 Gizli Geliştirici & Testçi Modu: Başlığa veya TV kumandasında sürüm rozetine 5 kez hızlıca basıldığında Dağıtım Kanalı butonunu açar/kapatır
        let devTapCount = 0;
        let devTapTimer = null;
        const handleDevUnlockTap = () => {
            devTapCount++;
            if (devTapTimer) clearTimeout(devTapTimer);
            devTapTimer = setTimeout(() => { devTapCount = 0; }, 3500);

            if (devTapCount >= 5) {
                devTapCount = 0;
                window.sfx.emerald();
                const isDev = localStorage.getItem("marinext_dev_mode") === "1";
                const newDev = isDev ? "0" : "1";
                try {
                    localStorage.setItem("marinext_dev_mode", newDev);
                } catch (e) {}
                const tDev = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                this.showQuickToast(
                    newDev === "1"
                        ? (tDev("devMenuOpened") || "🔓 Geliştirici Test Menüsü AÇILDI")
                        : (tDev("devMenuHidden") || "🔒 Geliştirici Test Menüsü GİZLENDİ"),
                    newDev === "1" ? "#06d6a0" : "#ffd166",
                    2800
                );
                if (!this.hasVipPass()) {
                    this.reinitAdMobForCurrentTrack();
                }
                this.updateSettingsUI();
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(80);
                }
            }
        };
        const settingsTitle = document.getElementById("settings-modal-title");
        if (settingsTitle) {
            settingsTitle.style.cursor = "pointer";
            settingsTitle.addEventListener("click", handleDevUnlockTap);
        }
        const settingsVersionBadge = document.getElementById("settings-version-badge");
        if (settingsVersionBadge) {
            settingsVersionBadge.addEventListener("click", handleDevUnlockTap);
        }

        const btnTestAd = document.getElementById("btn-test-ad");
        if (btnTestAd) {
            btnTestAd.addEventListener("click", () => {
                window.sfx.coin();
                const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);
                if (this.hasVipPass()) {
                    this.showQuickToast(trTxt("👑 VIP Test Override: Geliştirici test reklamı çalıştırılıyor..."), "#ffd166", 2600);
                }
                this.showRewardedAd(
                    trTxt("AdMob Test Videosu"),
                    trTxt("+50 Coin & +10 Zümrüt"),
                    () => {
                        this.addGoldCoins(50, true);
                        this.addEmeralds(10, true);
                        this.updateMapUI();
                        if (this.player) this.updateHUD();
                        this.showQuickToast(trTxt("🎉 AdMob Test Reklamı Başarılı! +50 Coin & +10 Zümrüt Hesabınıza Eklendi."), "#06d6a0", 4200);
                    },
                    { allowDevTest: true, placement: "dev_test" }
                );
            });
        }

        const btnTestAct2 = document.getElementById("btn-settings-test-act2");
        if (btnTestAct2) {
            btnTestAct2.addEventListener("click", () => {
                window.sfx.emerald();
                const nextOn = !this._devAct2Override;
                const tAct = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                if (nextOn) {
                    this._devAct2Override = true;
                    try {
                        localStorage.setItem("marinext_dev_act2_test", "1");
                    } catch (e) {}
                    this.isAct2Mode = true;
                    // Open at player's real Act II progress (e.g. 101 or 106), never jump to 150 or overwrite save/leaderboard
                    const realA2Idx = Math.max(0, Math.min(49, (this.unlockedAct2Levels || 1) - 1));
                    this.selectedAct2Level = realA2Idx;
                    this.selectedAct2WorldFilter = Math.floor(realA2Idx / 10);
                    this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
                    this.buildMapNodes();
                    this.updateMapUI();
                    this.updateSettingsUI();
                    this.showQuickToast(
                        `${tAct("devTestAct2Label") || "🌌 ÖTE EVREN TEST:"} ${tAct("devTestStateOn") || "AÇIK ✓"} (Kayıt/Liderlik Korumalı)`,
                        "#00f2fe",
                        3800
                    );
                } else {
                    this._devAct2Override = false;
                    try {
                        localStorage.setItem("marinext_dev_act2_test", "0");
                        localStorage.removeItem("marinext_dev_act2_backup_v1");
                    } catch (e) {}
                    this.syncAct2Milestones();
                    this.sanitizeUnlockedInventory();
                    this.saveProgress();
                    this.selectedLevel = Math.max(0, Math.min((this.unlockedLevels || 1) - 1, Number(this.selectedLevel) || 0));
                    this.selectedAct2Level = Math.max(0, Math.min((this.unlockedAct2Levels || 1) - 1, Number(this.selectedAct2Level) || 0));
                    if (!this.act2Unlocked) this.isAct2Mode = false;
                    this.selectedAct2WorldFilter = Math.floor(this.selectedAct2Level / 10);
                    this.selectedWorldFilter = this.isAct2Mode
                        ? (10 + this.selectedAct2WorldFilter)
                        : Math.floor(this.selectedLevel / 10);
                    this.buildMapNodes();
                    this.updateMapUI();
                    this.updateSettingsUI();
                    this.showQuickToast(
                        `${tAct("devTestAct2Label") || "🌌 ÖTE EVREN TEST:"} ${tAct("devTestStateOff") || "KAPALI"}`,
                        "#ffd166",
                        3000
                    );
                }
            });
        }

        document.getElementById("btn-settings-restart-level").addEventListener("click", () => {
            document.getElementById("screen-settings").classList.add("hidden");
            window.sfx.coin();
            this.savedCheckpoint = null;
            this.activeCheckpoint = null;
            this.checkpointFreeReviveUsed = false;
            this.levelTimeLimitSec = 0;
            this.levelTimeLeftSec = 0;
            this.timeExtensionsUsed = 0;
            this._isTimeExpiredModal = false;
            this._lastTimerWarnSec = -1;
            this.saveProgress();
            if (this.isAct2Mode) {
                this.startLevel(this.selectedAct2Level, false, true);
            } else {
                this.startLevel(this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel, this.isTrollMode, false);
            }
        });

        document.getElementById("btn-settings-reset-all").addEventListener("click", () => {
            const RESET_CONFIRM_MESSAGES = {
                tr: "⚠️ DİKKAT: Tüm oyun ilerlemeniz (100 normal + 50 trol bölüm), yıldızlar, altınlar, zümrütler, kostümler ve bulut kayıtlarınız sıfırlanacaktır.\n\nBu işlem geri alınamaz! Sıfırlamak istediğinize emin misiniz?",
                en: "⚠️ WARNING: All game progress (100 normal + 50 troll levels), stars, coins, emeralds, skins, and cloud saves will be reset.\n\nThis action cannot be undone! Are you sure you want to reset everything?",
                ko: "⚠️ 주의: 모든 게임 진행 상황(일반 100개 + 트롤 50개 레벨), 별, 코인, 에메랄드, 스킨 및 클라우드 저장이 초기화됩니다.\n\n이 작업은 되돌릴 수 없습니다! 정말 초기화하시겠습니까?",
                ja: "⚠️ 警告: すべてのゲーム進行状況（通常100ステージ + トロール50ステージ）、スター、コイン、エメラルド、スキン、クラウドセーブがリセットされます。\n\nこの操作は元に戻せません！本当にリセットしますか？",
                zh: "⚠️ 警告：所有游戏进度（100个普通关卡 + 50个恶搞关卡）、星星、金币、绿宝石、皮肤和云端存档都将被重置。\n\n此操作无法撤销！您确定要重置吗？",
                ru: "⚠️ ВНИМАНИЕ: Весь игровой прогресс (100 обычных + 50 тролль-уровней), звёзды, монеты, изумруды, скины и облачные сохранения будут сброшены.\n\nЭто действие необратимо! Вы уверены, что хотите сбросить прогресс?",
                es: "⚠️ ATENCIÓN: Se restablecerá todo el progreso del juego (100 niveles normales + 50 niveles trol), estrellas, monedas, esmeraldas, aspectos y guardados en la nube.\n\n¡Esta acción no se puede deshacer! ¿Estás seguro de que deseas restablecer todo?",
                fr: "⚠️ ATTENTION : Toute votre progression de jeu (100 niveaux normaux + 50 niveaux troll), étoiles, pièces, émeraudes, skins et sauvegardes cloud sera réinitialisée.\n\nCette action est irréversible ! Êtes-vous sûr de vouloir tout réinitialiser ?",
                it: "⚠️ ATTENZIONE: Tutti i progressi di gioco (100 livelli normali + 50 livelli troll), stelle, monete, smeraldi, skin e salvataggi cloud verranno ripristinati.\n\nQuesta azione non può essere annullata! Sei sicuro di voler resettare tutto?"
            };

            const confirmMsg = RESET_CONFIRM_MESSAGES[this.lang] || RESET_CONFIRM_MESSAGES.en;

            if (!window.confirm(confirmMsg)) {
                return;
            }

            const resetTime = Date.now();
            try {
                localStorage.setItem("marinext2100_last_reset_time", String(resetTime));
                localStorage.removeItem("shadow_jumper_save_v3");
                localStorage.removeItem("marinext2100_save_v4_season1");
                localStorage.removeItem("marinext2100_save_v5_season1");
                localStorage.removeItem("shadow_jumper_audio_v1");
                localStorage.removeItem("marinext_privacy_consent_v1");
                localStorage.removeItem("marinext_walkthrough_seen");
                localStorage.removeItem("marinext2100_lb_cache_v5");
                localStorage.removeItem("marinext2100_lb_cache_v6");
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.clearLocalBackup === "function") {
                    window.MarinextCloudBridge.clearLocalBackup();
                }
            } catch (e) {
                // Ignore storage errors
            }
            this.resetAllProgressToFactoryDefault();

            const DEFAULT_PLAYER_NAMES = {
                tr: "Gölge Şövalye",
                en: "Shadow Knight",
                ko: "그림자 기사",
                ja: "影の騎士",
                zh: "暗影骑士",
                ru: "Рыцарь Теней",
                es: "Caballero Sombrío",
                fr: "Chevalier de l'Ombre",
                it: "Cavaliere dell'Ombra"
            };
            this.playerName = DEFAULT_PLAYER_NAMES[this.lang] || DEFAULT_PLAYER_NAMES.en;
            this.selectedAvatarId = "av_1";
            this.saveProgress(true);
            this.syncLeaderboardToPlayGames();
            this.updateProfileDisplay();
            this.buildMapNodes();
            this.buildTrollMapNodes();
            this.updateMapUI();
            window.sfx.powerUpSpawn();
            document.getElementById("screen-settings").classList.add("hidden");
            this.showMapScreen();
        });

        const btnSettingsCloudSync = document.getElementById("btn-settings-cloud-sync");
        if (btnSettingsCloudSync) {
            btnSettingsCloudSync.addEventListener("click", () => {
                window.sfx.coin();
                document.getElementById("screen-settings").classList.add("hidden");
                this.openProfileModal();
                this.triggerManualCloudSync();
            });
        }

        const btnCloudSyncNow = document.getElementById("btn-cloud-sync-now");
        if (btnCloudSyncNow) {
            btnCloudSyncNow.addEventListener("click", () => {
                window.sfx.powerUpSpawn();
                this.triggerManualCloudSync();
            });
        }

        const btnCloudExportDrive = document.getElementById("btn-cloud-export-drive");
        if (btnCloudExportDrive) {
            btnCloudExportDrive.addEventListener("click", () => {
                window.sfx.coin();
                this.exportCloudSaveToDrive();
            });
        }

        const btnCloudImportDrive = document.getElementById("btn-cloud-import-drive");
        const inputCloudImportFile = document.getElementById("input-cloud-import-file");
        if (btnCloudImportDrive && inputCloudImportFile) {
            btnCloudImportDrive.addEventListener("click", () => {
                window.sfx.coin();
                inputCloudImportFile.value = "";
                inputCloudImportFile.click();
            });
            inputCloudImportFile.addEventListener("change", (ev) => {
                const file = ev.target && ev.target.files && ev.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    const text = String(reader.result || "");
                    if (window.onMarinextCloudSnapshotLoaded) {
                        window.onMarinextCloudSnapshotLoaded(text, "Google Drive Yedek Dosyası");
                        window.sfx.powerUpSpawn();
                    }
                };
                reader.readAsText(file);
            });
        }

        const btnOpenChangelog = document.getElementById("btn-open-changelog");
        if (btnOpenChangelog) {
            btnOpenChangelog.addEventListener("click", () => {
                window.sfx.coin();
                this.showWhatsNewModal(true);
            });
        }

        // 👑 VIP Pass & Lifetime Remove Ads Store Handlers
        const openVipWithSource = (src) => {
            window.sfx.coin();
            this.openVipStore(src);
        };
        const btnMapVip = document.getElementById("btn-map-vip");
        if (btnMapVip) btnMapVip.addEventListener("click", () => openVipWithSource("map"));
        const btnMapVipChest = document.getElementById("btn-map-vip-chest");
        if (btnMapVipChest) {
            btnMapVipChest.addEventListener("click", () => {
                window.sfx.coin();
                this.claimDailyVipChest();
            });
        }
        const mapTournStrip = document.getElementById("map-tournament-strip");
        if (mapTournStrip) {
            mapTournStrip.addEventListener("click", () => {
                window.sfx.coin();
                const summary = this.getNextTournamentMilestoneSummary();
                if (summary) this.showQuickToast(summary, "#ffd166", 3800);
            });
        }
        const btnTournInspect = document.getElementById("btn-tournament-inspect");
        if (btnTournInspect) {
            btnTournInspect.addEventListener("click", () => {
                window.sfx.coin();
                const m = this._activeTournamentMilestone;
                this._studioReturnModalState = (this.state === "victory" || this.state === "gameover" || this.state === "paused") ? this.state : null;
                const tModal = document.getElementById("screen-tournament-reward");
                if (tModal) tModal.classList.add("hidden");
                const vModal = document.getElementById("screen-modal");
                if (vModal) vModal.classList.add("hidden");
                if (m) this.openRewardDestination(m);
            });
        }
        const closeTournModal = () => {
            window.sfx.coin();
            const tModal = document.getElementById("screen-tournament-reward");
            if (tModal) tModal.classList.add("hidden");
            if (this.state === "victory") {
                const vModal = document.getElementById("screen-modal");
                if (vModal) vModal.classList.remove("hidden");
            }
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(35);
            }
        };
        const continueFromTournModal = () => {
            window.sfx.coin();
            const tModal = document.getElementById("screen-tournament-reward");
            if (tModal) tModal.classList.add("hidden");
            const nextBtn = document.getElementById("btn-next-level");
            if (this.state === "victory" && nextBtn && !nextBtn.classList.contains("hidden")) {
                nextBtn.click();
                return;
            }
            if (this.state === "victory") {
                const vModal = document.getElementById("screen-modal");
                if (vModal) vModal.classList.remove("hidden");
            }
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(35);
            }
        };
        const btnTournContinue = document.getElementById("btn-tournament-continue");
        if (btnTournContinue) btnTournContinue.addEventListener("click", continueFromTournModal);
        const btnCloseTournX = document.getElementById("btn-close-tournament-x");
        if (btnCloseTournX) btnCloseTournX.addEventListener("click", closeTournModal);
        const btnCoachActivate = document.getElementById("btn-coach-activate");
        if (btnCoachActivate) {
            btnCoachActivate.addEventListener("click", () => {
                const upgId = this._pendingCoachUpgradeId;
                if (!upgId) return;
                const nowOn = this.toggleUpgradeActive(upgId);
                if (nowOn) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("ability_coach_activated", { upgrade_id: upgId, level_fail_streak: this.levelFailStreak || 0 });
                    }
                    const box = document.getElementById("gameover-coach-box");
                    if (box) box.classList.add("hidden");
                    const tUi = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
                    const rawUpg = SHOP_CATALOG.find((u) => u.id === upgId);
                    const locUpg = rawUpg && window.getLocalizedShopItem ? window.getLocalizedShopItem(rawUpg, this.lang) : rawUpg;
                    this.showQuickToast(tUi("coachActivatedToast", { item: (locUpg && locUpg.title) || upgId }) || `⚡ ${(locUpg && locUpg.title) || upgId} aktif edildi!`, "#06d6a0", 3400);
                    this._pendingCoachUpgradeId = null;
                }
            });
        }

        const btnSettingsVip = document.getElementById("btn-settings-vip");
        if (btnSettingsVip) btnSettingsVip.addEventListener("click", () => openVipWithSource("settings"));
        const btnShopVip = document.getElementById("btn-shop-vip");
        if (btnShopVip) btnShopVip.addEventListener("click", () => openVipWithSource("shop"));
        const btnModalVipNudge = document.getElementById("btn-modal-vip-nudge");
        if (btnModalVipNudge) btnModalVipNudge.addEventListener("click", () => openVipWithSource("post_level"));

        const btnGameOverVipRevive = document.getElementById("btn-gameover-vip-revive");
        if (btnGameOverVipRevive) {
            btnGameOverVipRevive.addEventListener("click", () => {
                const isTimeExt = Boolean(this._isTimeExpiredModal);
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("vip_cta_click", { placement: isTimeExt ? "time_expired_ext" : "gameover_revive" });
                }
                this.pendingVipPostPurchaseAction = isTimeExt ? "time_ext" : "revive";
                openVipWithSource(isTimeExt ? "time_expired_ext" : "gameover_revive");
            });
        }
        const btnVictoryVipDouble = document.getElementById("btn-victory-vip-double");
        if (btnVictoryVipDouble) {
            btnVictoryVipDouble.addEventListener("click", () => {
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("vip_cta_click", { placement: "victory_double" });
                }
                this.pendingVipPostPurchaseAction = "double";
                openVipWithSource("victory_double");
            });
        }
        const btnInsuffVip = document.getElementById("btn-insuff-vip");
        if (btnInsuffVip) {
            btnInsuffVip.addEventListener("click", () => {
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("vip_cta_click", { placement: "insufficient_balance" });
                }
                this.pendingVipPostPurchaseAction = null;
                const insuffM = document.getElementById("screen-insufficient-balance");
                if (insuffM) insuffM.classList.add("hidden");
                openVipWithSource("insufficient_balance");
            });
        }

        const btnCloseVipX = document.getElementById("btn-close-vip-x");
        if (btnCloseVipX) btnCloseVipX.addEventListener("click", () => this.closeVipStore());
        const vipOverlayEl = document.getElementById("screen-vip-store");
        if (vipOverlayEl) {
            vipOverlayEl.addEventListener("click", (e) => {
                if (e.target === vipOverlayEl) this.closeVipStore();
            });
        }
        const btnVipRestore = document.getElementById("btn-vip-restore");
        if (btnVipRestore) btnVipRestore.addEventListener("click", () => this.restoreBillingPurchases());
        const btnVipManageSub = document.getElementById("btn-vip-manage-sub");
        if (btnVipManageSub) btnVipManageSub.addEventListener("click", () => this.openPlaySubscriptionManager());
        const btnVipPrivacy = document.getElementById("btn-vip-privacy");
        if (btnVipPrivacy) {
            btnVipPrivacy.addEventListener("click", () => {
                window.sfx.coin();
                if (typeof window.applyMarinextExtendedUI === "function") {
                    window.applyMarinextExtendedUI(this);
                }
                const webPrivBtn = document.getElementById("btn-privacy-open-web");
                if (webPrivBtn) webPrivBtn.classList.toggle("hidden", this.isAndroidTvMode() && this.isNativeAndroid());
                const privModal = document.getElementById("screen-privacy");
                if (privModal) privModal.classList.remove("hidden");
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") window.MarinextTV.scheduleFocusSync(60);
            });
        }
        const btnVipTerms = document.getElementById("btn-vip-terms");
        if (btnVipTerms) {
            btnVipTerms.addEventListener("click", () => {
                window.sfx.coin();
                this.openTermsModal();
            });
        }
        const closeTermsHandler = () => {
            window.sfx.coin();
            const termsModal = document.getElementById("screen-terms");
            if (termsModal) termsModal.classList.add("hidden");
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") window.MarinextTV.scheduleFocusSync(60);
        };
        const btnCloseTerms = document.getElementById("btn-close-terms");
        if (btnCloseTerms) btnCloseTerms.addEventListener("click", closeTermsHandler);
        const btnCloseTermsX = document.getElementById("btn-close-terms-x");
        if (btnCloseTermsX) btnCloseTermsX.addEventListener("click", closeTermsHandler);

        const closeVipExpiredModal = () => {
            window.sfx.coin();
            const m = document.getElementById("screen-vip-expired");
            if (m) m.classList.add("hidden");
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
        };
        const btnVipExpiredRenew = document.getElementById("btn-vip-expired-renew");
        if (btnVipExpiredRenew) {
            btnVipExpiredRenew.addEventListener("click", () => {
                window.sfx.coin();
                const m = document.getElementById("screen-vip-expired");
                if (m) m.classList.add("hidden");
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("vip_expiry_renew_clicked", { source: "vip_expired_modal" });
                }
                this.openVipStore("vip_expired_modal");
            });
        }
        const btnVipExpiredLater = document.getElementById("btn-vip-expired-later");
        if (btnVipExpiredLater) btnVipExpiredLater.addEventListener("click", closeVipExpiredModal);

        const btnWebPlayInstall = document.getElementById("btn-web-play-install");
        if (btnWebPlayInstall) {
            btnWebPlayInstall.addEventListener("click", () => {
                window.sfx.coin();
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("web_play_install_clicked", { source: "victory_card" });
                }
            });
        }
        const btnWebPlayInstallClose = document.getElementById("btn-web-play-install-close");
        if (btnWebPlayInstallClose) {
            btnWebPlayInstallClose.addEventListener("click", () => {
                window.sfx.coin();
                try { sessionStorage.setItem("marinext_web_install_dismissed", "1"); } catch (e) {}
                const card = document.getElementById("web-play-install-card");
                if (card) card.classList.add("hidden");
            });
        }

        const btnOpenPrivacy = document.getElementById("btn-open-privacy");
        if (btnOpenPrivacy) {
            btnOpenPrivacy.addEventListener("click", () => {
                window.sfx.coin();
                if (typeof window.applyMarinextExtendedUI === "function") {
                    window.applyMarinextExtendedUI(this);
                }
                const privModal = document.getElementById("screen-privacy");
                if (privModal) privModal.classList.remove("hidden");
            });
        }
        const closePrivacyHandler = () => {
            window.sfx.coin();
            const privModal = document.getElementById("screen-privacy");
            if (privModal) privModal.classList.add("hidden");
        };
        const btnClosePrivacy = document.getElementById("btn-close-privacy");
        if (btnClosePrivacy) btnClosePrivacy.addEventListener("click", closePrivacyHandler);
        const btnClosePrivacyX = document.getElementById("btn-close-privacy-x");
        if (btnClosePrivacyX) btnClosePrivacyX.addEventListener("click", closePrivacyHandler);

        // First-Run Consent Handlers
        const btnAcceptFirstConsent = document.getElementById("btn-accept-first-consent");
        if (btnAcceptFirstConsent) {
            btnAcceptFirstConsent.addEventListener("click", () => {
                window.sfx.powerUpSpawn();
                try {
                    localStorage.setItem("marinext_privacy_consent_v1", String(Date.now()));
                    localStorage.setItem("marinext2100_last_seen_version", String(MARINEXT_APP_VERSION_CODE));
                } catch (e) {}
                const fcModal = document.getElementById("screen-first-consent");
                if (fcModal) fcModal.classList.add("hidden");
                if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(60);
                }
                if (window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
                    window.MarinextTvPad.scheduleStartupIntroCheck(350);
                }
            });
        }
        const btnReadFirstPrivacy = document.getElementById("btn-read-first-privacy");
        if (btnReadFirstPrivacy) {
            btnReadFirstPrivacy.addEventListener("click", () => {
                window.sfx.coin();
                if (typeof window.applyMarinextExtendedUI === "function") {
                    window.applyMarinextExtendedUI(this);
                }
                const privModal = document.getElementById("screen-privacy");
                if (privModal) privModal.classList.remove("hidden");
            });
        }

        const btnPrivacyConsent = document.getElementById("btn-privacy-consent");
        if (btnPrivacyConsent) {
            btnPrivacyConsent.addEventListener("click", () => {
                window.sfx.coin();
                this.manageAdPrivacyConsent();
            });
        }

        const closeAdConsentHandler = () => {
            window.sfx.coin();
            const modal = document.getElementById("screen-ad-consent");
            if (modal) modal.classList.add("hidden");
        };
        const btnCloseAdConsent = document.getElementById("btn-close-ad-consent");
        if (btnCloseAdConsent) btnCloseAdConsent.addEventListener("click", closeAdConsentHandler);
        const btnCloseAdConsentX = document.getElementById("btn-close-ad-consent-x");
        if (btnCloseAdConsentX) btnCloseAdConsentX.addEventListener("click", closeAdConsentHandler);

        const btnTogglePersonalizedAds = document.getElementById("btn-toggle-personalized-ads");
        if (btnTogglePersonalizedAds) {
            btnTogglePersonalizedAds.addEventListener("click", () => {
                window.sfx.coin();
                this.personalizedAds = !this.personalizedAds;
                try {
                    localStorage.setItem("marinext_personalized_ads", this.personalizedAds ? "1" : "0");
                } catch (e) {}
                this._rewardedAdPreloaded = false;
                this._rewardedPreloadPromise = null;
                this.updateAdConsentUI();
                if (!this.hasVipPass()) {
                    this.preloadRewardedAd();
                }
            });
        }

        const btnOpenGoogleUmp = document.getElementById("btn-open-google-ump-form");
        if (btnOpenGoogleUmp) {
            btnOpenGoogleUmp.addEventListener("click", async () => {
                window.sfx.coin();
                const statusEl = document.getElementById("ad-consent-region-status");
                if (statusEl) {
                    statusEl.classList.remove("hidden");
                    statusEl.style.display = "block";
                    statusEl.textContent = "...";
                }

                let formShown = false;
                try {
                    if (this.hasVipPass()) {
                        const btVipUmp = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
                        if (statusEl) {
                            statusEl.textContent = btVipUmp("toastVipUmpSkipped") || "👑 VIP Pass aktif — tüm reklamlar kapalıdır ✓";
                        }
                        return;
                    }
                    const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
                    if (capAdMob) {
                        // 1. First check if showPrivacyOptionsForm exists (AdMob UMP SDK v2+)
                        if (typeof capAdMob.showPrivacyOptionsForm === "function") {
                            await capAdMob.showPrivacyOptionsForm();
                            formShown = true;
                        } else if (typeof capAdMob.requestConsentInfo === "function") {
                            const consentInfo = await capAdMob.requestConsentInfo();
                            if (consentInfo && consentInfo.isConsentFormAvailable && typeof capAdMob.showConsentForm === "function") {
                                await capAdMob.showConsentForm();
                                formShown = true;
                            }
                        }
                    }
                } catch (e) {
                    console.log("[AdMob UMP] Consent check:", e);
                }

                if (statusEl) {
                    const msg = formShown
                        ? "Google UMP (GDPR) Rıza Formu başarıyla güncellendi ✓"
                        : "Bölgenizde (AB/AET dışı) ek Google UMP formu zorunlu değildir • Yukarıdaki butonla reklam tercihinizi doğrudan değiştirebilirsiniz ✓";
                    statusEl.textContent = typeof window.translateMarinextGameText === "function"
                        ? window.translateMarinextGameText(msg, this.lang)
                        : msg;
                }
            });
        }

        // 💬 In-App Feedback & Google Play Console Tester Feedback Modal
        const openFeedbackHandler = () => {
            this.resetInputs();
            window.sfx.emerald();
            const settingsModal = document.getElementById("screen-settings");
            if (settingsModal && !settingsModal.classList.contains("hidden")) {
                settingsModal.classList.add("hidden");
            }
            this.openFeedbackModal();
        };
        const btnMapFeedback = document.getElementById("btn-map-feedback");
        if (btnMapFeedback) btnMapFeedback.addEventListener("click", openFeedbackHandler);
        const btnSettingsFeedback = document.getElementById("btn-settings-feedback");
        if (btnSettingsFeedback) btnSettingsFeedback.addEventListener("click", openFeedbackHandler);

        const closeFeedbackHandler = () => {
            window.sfx.coin();
            const fbModal = document.getElementById("screen-feedback");
            if (fbModal) fbModal.classList.add("hidden");
        };
        const btnCloseFeedback = document.getElementById("btn-close-feedback");
        if (btnCloseFeedback) btnCloseFeedback.addEventListener("click", closeFeedbackHandler);
        const btnCloseFeedbackX = document.getElementById("btn-close-feedback-x");
        if (btnCloseFeedbackX) btnCloseFeedbackX.addEventListener("click", closeFeedbackHandler);

        document.querySelectorAll("#feedback-stars-row .feedback-star-btn").forEach((starBtn) => {
            starBtn.addEventListener("click", () => {
                window.sfx.coin();
                this.feedbackStars = Number(starBtn.getAttribute("data-star")) || 5;
                document.querySelectorAll("#feedback-stars-row .feedback-star-btn").forEach((b) => {
                    const s = Number(b.getAttribute("data-star")) || 1;
                    b.classList.toggle("active", s <= this.feedbackStars);
                });
            });
        });

        document.querySelectorAll("#feedback-category-row .feedback-cat-chip").forEach((chipBtn) => {
            chipBtn.addEventListener("click", () => {
                window.sfx.coin();
                this.feedbackCategory = chipBtn.getAttribute("data-cat") || "Öneri & Yeni Fikir";
                document.querySelectorAll("#feedback-category-row .feedback-cat-chip").forEach((b) => {
                    b.classList.toggle("active", b === chipBtn);
                });
            });
        });

        const btnSubmitPlayConsole = document.getElementById("btn-submit-feedback-playconsole");
        if (btnSubmitPlayConsole) {
            btnSubmitPlayConsole.addEventListener("click", () => {
                window.sfx.emerald();
                this.submitFeedbackToPlayConsole(true);
            });
        }

        const btnSubmitDirect = document.getElementById("btn-submit-feedback-direct");
        if (btnSubmitDirect) {
            btnSubmitDirect.addEventListener("click", () => {
                window.sfx.coin();
                this.submitFeedbackToPlayConsole(false);
            });
        }

        // ⭐ Rate App & Google Play In-App Review Settings & Modal Listeners
        const btnSettingsRateApp = document.getElementById("btn-settings-rate-app");
        if (btnSettingsRateApp) {
            btnSettingsRateApp.addEventListener("click", () => {
                this.resetInputs();
                window.sfx.coin();
                const settingsModal = document.getElementById("screen-settings");
                if (settingsModal && !settingsModal.classList.contains("hidden")) {
                    settingsModal.classList.add("hidden");
                }
                // Open Google Play Store directly so user ratings and reviews always reach the store reliably
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("rate_store_opened", { source: "settings" });
                }
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.openPlayStoreRate === "function") {
                    window.MarinextCloudBridge.openPlayStoreRate();
                } else {
                    window.open("https://play.google.com/store/apps/details?id=com.cgstudiohome.marinext2100", "_blank");
                }
            });
        }

        const btnSettingsTutorial = document.getElementById("btn-settings-tutorial");
        if (btnSettingsTutorial) {
            btnSettingsTutorial.addEventListener("click", () => {
                this.resetInputs();
                window.sfx.emerald();
                const settingsModal = document.getElementById("screen-settings");
                if (settingsModal && !settingsModal.classList.contains("hidden")) {
                    settingsModal.classList.add("hidden");
                }
                this._pendingStartAfterTutorial = null;
                this.openTutorialModal(0);
            });
        }

        // 📖 Walkthrough & Tutorial Controls
        this.tutorialCurrentStep = 0;
        const btnTutorialSkip = document.getElementById("btn-tutorial-skip");
        if (btnTutorialSkip) {
            btnTutorialSkip.addEventListener("click", () => {
                window.sfx.coin();
                this.closeTutorialModal();
            });
        }
        const btnCloseTutorialX = document.getElementById("btn-close-tutorial-x");
        if (btnCloseTutorialX) {
            btnCloseTutorialX.addEventListener("click", () => {
                window.sfx.coin();
                this.closeTutorialModal();
            });
        }
        const btnTutorialNext = document.getElementById("btn-tutorial-next");
        if (btnTutorialNext) {
            btnTutorialNext.addEventListener("click", () => {
                window.sfx.coin();
                const langCatalog = (window.MARINEXT_TUTORIAL_DATA && window.MARINEXT_TUTORIAL_DATA[this.lang]) || (window.MARINEXT_TUTORIAL_DATA && window.MARINEXT_TUTORIAL_DATA.en) || {};
                const steps = (langCatalog.steps && Array.isArray(langCatalog.steps)) ? langCatalog.steps : [];
                const totalSteps = steps.length || 4;
                if (this.tutorialCurrentStep < totalSteps - 1) {
                    this.tutorialCurrentStep++;
                    this.renderTutorialStep();
                } else {
                    this.closeTutorialModal();
                }
            });
        }
        const btnTutorialPrev = document.getElementById("btn-tutorial-prev");
        if (btnTutorialPrev) {
            btnTutorialPrev.addEventListener("click", () => {
                window.sfx.coin();
                if (this.tutorialCurrentStep > 0) {
                    this.tutorialCurrentStep--;
                    this.renderTutorialStep();
                }
            });
        }

        // ⭐ Rate App Modal Handlers
        const openDirectPlayStoreRating = (sourceTag) => {
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("rate_store_opened", { source: sourceTag });
            }
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.openPlayStoreRate === "function") {
                window.MarinextCloudBridge.openPlayStoreRate();
            } else {
                window.open("https://play.google.com/store/apps/details?id=com.cgstudiohome.marinext2100", "_blank");
            }
        };
        const closeRateModalAndResume = () => {
            if (this._pendingVipExpiryFinalize) {
            this.finalizePendingVipExpiry();
        } else if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
            this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
        }
        this.cancelRatePromptTimer();
            const rateModal = document.getElementById("screen-rate-app");
            if (rateModal) rateModal.classList.add("hidden");
            if (this._pausedByRateModal) {
                this._pausedByRateModal = false;
                if (this.state === "paused") this.resumeGame();
            }
        };
        const btnActionRateNow = document.getElementById("btn-action-rate-now");
        if (btnActionRateNow) {
            btnActionRateNow.addEventListener("click", () => {
                window.sfx.emerald();
                localStorage.setItem("marinext_rate_v1", "done");
                closeRateModalAndResume();
                openDirectPlayStoreRating("rate_modal");
            });
        }
        const btnActionRateFeedback = document.getElementById("btn-action-rate-feedback");
        if (btnActionRateFeedback) {
            btnActionRateFeedback.addEventListener("click", () => {
                window.sfx.coin();
                localStorage.setItem("marinext_rate_v1", "feedback");
                if (this._pendingVipExpiryFinalize) {
            this.finalizePendingVipExpiry();
        } else if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
            this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
        }
        this.cancelRatePromptTimer();
                this._pausedByRateModal = false;
                const rateModal = document.getElementById("screen-rate-app");
                if (rateModal) rateModal.classList.add("hidden");
                this.openFeedbackModal();
            });
        }
        const btnActionRateLater = document.getElementById("btn-action-rate-later");
        if (btnActionRateLater) {
            btnActionRateLater.addEventListener("click", () => {
                window.sfx.coin();
                closeRateModalAndResume();
            });
        }
        const btnCloseRateX = document.getElementById("btn-close-rate-x");
        if (btnCloseRateX) {
            btnCloseRateX.addEventListener("click", () => {
                window.sfx.coin();
                closeRateModalAndResume();
            });
        }

        document.querySelectorAll(".rate-star-icon").forEach((star, idx) => {
            star.addEventListener("click", () => {
                window.sfx.coin();
                document.querySelectorAll(".rate-star-icon").forEach((s, i) => {
                    s.style.color = i <= idx ? "#ffd166" : "rgba(255, 255, 255, 0.3)";
                });
                const rateModal = document.getElementById("screen-rate-app");
                if (idx >= 3) {
                    localStorage.setItem("marinext_rate_v1", "done");
                    setTimeout(() => {
                        if (rateModal) rateModal.classList.add("hidden");
                        openDirectPlayStoreRating("rate_modal_star");
                    }, 180);
                } else {
                    localStorage.setItem("marinext_rate_v1", "feedback");
                    this.feedbackStars = idx + 1;
                    document.querySelectorAll("#feedback-stars-row .feedback-star-btn").forEach((b) => {
                        const s = Number(b.getAttribute("data-star")) || 1;
                        b.classList.toggle("active", s <= this.feedbackStars);
                    });
                    setTimeout(() => {
                        if (rateModal) rateModal.classList.add("hidden");
                        this.openFeedbackModal();
                    }, 180);
                }
            });
        });

        // 🏆 Hybrid Neon Leaderboard & Google Play Games Rankings Modal
        const openLbFromAnyTrigger = () => {
            this.resetInputs();
            window.sfx.emerald();
            if (this.state === "playing") {
                this.state = "leaderboard_in_game";
            }
            this.openLeaderboardModal();
        };
        ["btn-map-leaderboard", "hud-goldcoin-box", "hud-score-box"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener("click", openLbFromAnyTrigger);
        });
        const closeLbHandler = () => {
            window.sfx.coin();
            const lbModal = document.getElementById("screen-leaderboard");
            if (lbModal) lbModal.classList.add("hidden");
            if (this.state === "leaderboard_in_game") {
                this.state = "playing";
            }
        };
        const btnCloseLbX = document.getElementById("btn-close-leaderboard-x");
        if (btnCloseLbX) btnCloseLbX.addEventListener("click", closeLbHandler);
        const lbOverlay = document.getElementById("screen-leaderboard");
        if (lbOverlay) {
            lbOverlay.addEventListener("click", (e) => {
                if (e.target === lbOverlay) closeLbHandler();
            });
        }

        document.querySelectorAll("#lb-category-tabs .lb-cat-tab").forEach((tabBtn) => {
            tabBtn.addEventListener("click", () => {
                window.sfx.coin();
                this.activeLbCategory = tabBtn.getAttribute("data-lb-cat") || "score";
                document.querySelectorAll("#lb-category-tabs .lb-cat-tab").forEach((b) => {
                    b.classList.toggle("active", b === tabBtn);
                });
                this.renderLeaderboardUI();
            });
        });

        document.querySelectorAll("#lb-scope-pills .lb-scope-pill").forEach((pillBtn) => {
            pillBtn.addEventListener("click", () => {
                window.sfx.coin();
                this.activeLbScope = pillBtn.getAttribute("data-lb-scope") || "global";
                document.querySelectorAll("#lb-scope-pills .lb-scope-pill").forEach((b) => {
                    b.classList.toggle("active", b === pillBtn);
                });
                this.renderLeaderboardUI();
            });
        });

        const btnOpenPlayGamesLb = document.getElementById("btn-open-playgames-leaderboard");
        if (btnOpenPlayGamesLb) {
            btnOpenPlayGamesLb.addEventListener("click", () => {
                window.sfx.emerald();
                this.openOfficialPlayGamesLeaderboard();
            });
        }

        const btnOpenPlayGamesAch = document.getElementById("btn-open-playgames-achievements");
        if (btnOpenPlayGamesAch) {
            btnOpenPlayGamesAch.addEventListener("click", () => {
                window.sfx.emerald();
                this.openOfficialPlayGamesAchievements();
            });
        }

        const btnClaimLbReward = document.getElementById("btn-claim-lb-reward");
        if (btnClaimLbReward) {
            btnClaimLbReward.addEventListener("click", () => {
                this.claimLeaderboardLeagueReward();
            });
        }

        const closeSettingsHandler = () => {
            document.getElementById("screen-settings").classList.add("hidden");
            if (this.state === "settings_in_game") {
                this.state = "playing";
            } else {
                this.updateMapUI();
            }
        };
        document.getElementById("btn-close-settings").addEventListener("click", closeSettingsHandler);
        const btnCloseSettingsX = document.getElementById("btn-close-settings-x");
        if (btnCloseSettingsX) btnCloseSettingsX.addEventListener("click", closeSettingsHandler);

        // Player Profile Modal (Square Frame Button -> Avatar -> Name -> Attributes -> 30 Avatars)
        const openProfileHandler = () => {
            this.resetInputs();
            window.sfx.emerald();
            if (this.state === "playing") {
                this.state = "profile_in_game";
            }
            this.openProfileModal();
        };
        const btnMapProfile = document.getElementById("btn-map-profile");
        if (btnMapProfile) btnMapProfile.addEventListener("click", openProfileHandler);
        const btnHudProfile = document.getElementById("btn-hud-profile");
        if (btnHudProfile) btnHudProfile.addEventListener("click", openProfileHandler);

        const nameInput = document.getElementById("profile-name-input");
        if (nameInput) {
            nameInput.addEventListener("input", (e) => {
                const val = e.target.value.trim();
                this.playerName = val.length > 0 ? val : "Gölge Şövalye";
                this.saveProgress();
                this.updateProfileDisplay();
            });
        }

        const closeProfileHandler = () => {
            if (nameInput) {
                const val = nameInput.value.trim();
                this.playerName = val.length > 0 ? val : "Gölge Şövalye";
            }
            this.saveProgress();
            this.updateProfileDisplay();
            window.sfx.coin();
            document.getElementById("screen-profile").classList.add("hidden");
            if (this.state === "profile_in_game") {
                this.state = "playing";
            } else {
                this.updateMapUI();
            }
        };

        const btnCloseProfile = document.getElementById("btn-close-profile");
        if (btnCloseProfile) btnCloseProfile.addEventListener("click", closeProfileHandler);
        const btnCloseProfileX = document.getElementById("btn-close-profile-x");
        if (btnCloseProfileX) btnCloseProfileX.addEventListener("click", closeProfileHandler);

        const profileOverlay = document.getElementById("screen-profile");
        if (profileOverlay) {
            profileOverlay.addEventListener("click", (e) => {
                if (e.target === profileOverlay) {
                    closeProfileHandler();
                }
            });
        }

        // Dedicated 30-Avatar Picker Modal (Opened from Profile Screen button or avatar)
        const openAvatarPickerHandler = () => {
            window.sfx.emerald();
            const pickerModal = document.getElementById("screen-avatar-picker");
            if (pickerModal) pickerModal.classList.remove("hidden");
        };
        const btnOpenAvatarPicker = document.getElementById("btn-open-avatar-picker");
        if (btnOpenAvatarPicker) btnOpenAvatarPicker.addEventListener("click", openAvatarPickerHandler);
        const profileHeroAvatar = document.getElementById("profile-hero-avatar");
        if (profileHeroAvatar) profileHeroAvatar.addEventListener("click", openAvatarPickerHandler);

        const closeAvatarPickerHandler = () => {
            window.sfx.coin();
            const pickerModal = document.getElementById("screen-avatar-picker");
            if (pickerModal) pickerModal.classList.add("hidden");
        };
        const btnCloseAvatarPicker = document.getElementById("btn-close-avatar-picker");
        if (btnCloseAvatarPicker) btnCloseAvatarPicker.addEventListener("click", closeAvatarPickerHandler);
        const btnCloseAvatarPickerX = document.getElementById("btn-close-avatar-picker-x");
        if (btnCloseAvatarPickerX) btnCloseAvatarPickerX.addEventListener("click", closeAvatarPickerHandler);
        const avatarPickerOverlay = document.getElementById("screen-avatar-picker");
        if (avatarPickerOverlay) {
            avatarPickerOverlay.addEventListener("click", (e) => {
                if (e.target === avatarPickerOverlay) closeAvatarPickerHandler();
            });
        }

        // Square Human Tongue (👅) Language Selector Modal (6 Languages: RU, TR, EN, IT, ES, FR)
        const openLangHandler = () => {
            this.resetInputs();
            window.sfx.emerald();
            if (this.state === "playing") {
                this.state = "lang_in_game";
            }
            this.openLanguageModal();
        };
        const btnMapLang = document.getElementById("btn-map-lang");
        if (btnMapLang) btnMapLang.addEventListener("click", openLangHandler);
        const btnHudLang = document.getElementById("btn-hud-lang");
        if (btnHudLang) btnHudLang.addEventListener("click", openLangHandler);

        const closeLangHandler = () => {
            window.sfx.coin();
            document.getElementById("screen-language").classList.add("hidden");
            if (this.state === "lang_in_game") {
                this.state = "playing";
                this.updateHUD();
            } else {
                this.updateMapUI();
            }
        };
        const btnCloseLang = document.getElementById("btn-close-lang");
        if (btnCloseLang) btnCloseLang.addEventListener("click", closeLangHandler);
        const btnCloseLangX = document.getElementById("btn-close-lang-x");
        if (btnCloseLangX) btnCloseLangX.addEventListener("click", closeLangHandler);

        const langOverlay = document.getElementById("screen-language");
        if (langOverlay) {
            langOverlay.addEventListener("click", (e) => {
                if (e.target === langOverlay) {
                    closeLangHandler();
                }
            });
        }

        // 😡 Round Angry Man Button -> 50-Level Troll Mode Modal
        const openTrollHandler = () => {
            this.resetInputs();
            if (this.isLevelLockedByTvDemo(0, true, false)) {
                window.sfx.coin();
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: 0, is_troll: true, source: "troll_btn" });
                }
                this.openVipStore("tv_troll_gate");
                return;
            }
            window.sfx.hurt();
            this.isTrollMode = true;
            if (this.state === "playing") {
                this.state = "troll_in_game";
            }
            this.buildTrollTierFilterTabs();
            this.updateTrollMapUI();
            document.getElementById("screen-troll").classList.remove("hidden");
        };
        const btnMapTroll = document.getElementById("btn-map-troll");
        if (btnMapTroll) btnMapTroll.addEventListener("click", openTrollHandler);
        const btnHudTroll = document.getElementById("btn-hud-troll");
        if (btnHudTroll) btnHudTroll.addEventListener("click", openTrollHandler);

        const closeTrollHandler = () => {
            window.sfx.coin();
            document.getElementById("screen-troll").classList.add("hidden");
            if (this.state === "troll_in_game") {
                this.state = "playing";
            } else {
                this.isTrollMode = false;
                this.updateMapUI();
            }
        };
        const btnCloseTroll = document.getElementById("btn-close-troll");
        if (btnCloseTroll) btnCloseTroll.addEventListener("click", closeTrollHandler);
        const btnCloseTrollX = document.getElementById("btn-close-troll-x");
        if (btnCloseTrollX) btnCloseTrollX.addEventListener("click", closeTrollHandler);
        const trollOverlay = document.getElementById("screen-troll");
        if (trollOverlay) {
            trollOverlay.addEventListener("click", (e) => {
                if (e.target === trollOverlay) closeTrollHandler();
            });
        }

        const btnPlayTroll = document.getElementById("btn-play-troll");
        if (btnPlayTroll) {
            btnPlayTroll.addEventListener("click", () => {
                window.sfx.init();
                this.isTrollMode = true;
                document.getElementById("screen-troll").classList.add("hidden");
                this.startLevel(this.selectedTrollLevel, true);
            });
        }

        const btnUnlockAllTroll = document.getElementById("btn-unlock-all-troll");
        if (btnUnlockAllTroll) {
            btnUnlockAllTroll.addEventListener("click", () => {
                this.unlockedTrollLevels = 50;
                this.saveProgress();
                window.sfx.emerald();
                this.updateTrollMapUI();
            });
        }

        const btnMapAct2 = document.getElementById("btn-map-act2");
        if (btnMapAct2) {
            btnMapAct2.addEventListener("click", () => {
                window.sfx.coin();
                this.syncAct2Milestones();
                if (!this.act2Unlocked && !this._devAct2Override) {
                    this.openAct2LockedModal();
                    return;
                }
                this.isTrollMode = false;
                this.isAct2Mode = !this.isAct2Mode;
                this._pendingResumeAfterVictoryMode = "";
                if (this.isAct2Mode) {
                    this.selectedAct2WorldFilter = Math.min(4, Math.floor(this.selectedAct2Level / 10));
                    this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
                } else {
                    this.selectedWorldFilter = Math.min(9, Math.floor(this.selectedLevel / 10));
                }
                this.saveProgress(false);
                this.buildMapNodes();
                this.updateMapUI();
                if (this.isAct2Mode && !this.act2CelebrationClaimed) {
                    this.openAct2CelebrationModal(true);
                }
            });
        }

        const closeAct2Locked = () => {
            const m = document.getElementById("screen-act2-locked");
            if (m) m.classList.add("hidden");
        };
        ["btn-close-act2-locked", "btn-close-act2-locked-x"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener("click", closeAct2Locked);
        });
        const act2LockedOverlay = document.getElementById("screen-act2-locked");
        if (act2LockedOverlay) {
            act2LockedOverlay.addEventListener("click", (e) => {
                if (e.target === act2LockedOverlay) closeAct2Locked();
            });
        }

        const grantAct2FirstTimeGift = (playFanfare = false) => {
            if (!this.act2CelebrationClaimed) {
                this.act2CelebrationClaimed = true;
                this.act2Unlocked = true;
                if (!this.act2UnlockedAbilities) this.act2UnlockedAbilities = {};
                this.act2UnlockedAbilities.dash = true;
                this.addGoldCoins(1000, true);
                this.addEmeralds(250, true);
                this.addCrystals(100, true);
                if (playFanfare && window.sfx && typeof window.sfx.celebrationFanfare === "function") {
                    window.sfx.celebrationFanfare();
                }
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("act2_celebration_claimed", { level: 100 });
                    window.MarinextAnalytics.logEvent("ability_unlocked", { ability_id: "dash", level: 100 });
                }
                this.syncAnalyticsUserProperties();
                this.saveProgress(true);
            }
        };

        const claimAndEnterAct2 = () => {
            this.stopAct2CelebrationAnim();
            const celModal = document.getElementById("screen-act2-celebration");
            if (celModal) celModal.classList.add("hidden");
            grantAct2FirstTimeGift(true);
            this._pendingLevel100VictoryModal = false;
            this._celFromLevel100Victory = false;
            this._pendingResumeAfterVictoryMode = "";
            this.isTrollMode = false;
            this.isAct2Mode = true;
            const maxA2Idx = Math.max(0, Math.min(49, (this.unlockedAct2Levels || 1) - 1));
            const targetAct2Idx = Math.max(0, Math.min(maxA2Idx, Number(this.selectedAct2Level) || maxA2Idx));
            this.selectedAct2Level = targetAct2Idx;
            this.selectedAct2WorldFilter = Math.min(4, Math.floor(targetAct2Idx / 10));
            this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
            document.getElementById("screen-modal").classList.add("hidden");
            const tUi = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
            this.startLevel(targetAct2Idx, false, true);
            this.showQuickToast(
                tUi("act2EnterToast") || "🌌 ÖTE EVREN AKTİF! 50 Yeni Bölüm & ⚡ Faz Atılması Başladı!",
                "#00f2fe",
                4800
            );
        };
        const btnClaimCel = document.getElementById("btn-claim-act2-celebration");
        if (btnClaimCel) btnClaimCel.addEventListener("click", claimAndEnterAct2);

        const stayOnMapCel = () => {
            this.stopAct2CelebrationAnim();
            const celModal = document.getElementById("screen-act2-celebration");
            if (celModal) celModal.classList.add("hidden");
            grantAct2FirstTimeGift(false);
            const openPendingSummary = Boolean(this._pendingLevel100VictoryModal);
            this._pendingLevel100VictoryModal = false;
            this._celFromLevel100Victory = false;
            if (openPendingSummary) {
                const modal = document.getElementById("screen-modal");
                if (modal) modal.classList.remove("hidden");
            } else {
                this.updateMapUI();
            }
        };
        ["btn-close-act2-celebration", "btn-close-act2-cel-x"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener("click", stayOnMapCel);
        });

        document.getElementById("btn-resume").addEventListener("click", () => this.resumeGame());
        document.getElementById("btn-restart").addEventListener("click", () => {
            this.savedCheckpoint = null;
            this.activeCheckpoint = null;
            this.checkpointFreeReviveUsed = false;
            this.levelTimeLimitSec = 0;
            this.levelTimeLeftSec = 0;
            this.timeExtensionsUsed = 0;
            this._isTimeExpiredModal = false;
            this._lastTimerWarnSec = -1;
            this.saveProgress();
            if (this.isAct2Mode) {
                this.startLevel(this.selectedAct2Level, false, true);
            } else if (this.isTrollMode) {
                this.startLevel(this.selectedTrollLevel, true, false);
            } else {
                this.startLevel(this.selectedLevel, false, false);
            }
        });
        document.getElementById("btn-next-level").addEventListener("click", () => {
            const nowClick = Date.now();
            if (nowClick - (this._lastNextLevelClickMs || 0) < 250) return;
            this._lastNextLevelClickMs = nowClick;
            this._studioReturnModalState = null;
            this.clearAdPauseState();
            if (this.isAct2Mode) {
                const next = Math.min(49, this.selectedAct2Level + 1);
                if (this.isLevelLockedByTvDemo(next, false, true)) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: 101 + next, source: "next_level" });
                    }
                    this.openVipStore("tv_level_gate");
                    return;
                }
                this.selectedAct2Level = next;
                this.startLevel(next, false, true);
            } else if (this.isTrollMode) {
                const next = Math.min(49, this.selectedTrollLevel + 1);
                if (this.isLevelLockedByTvDemo(next, true, false)) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: next + 1, is_troll: true, source: "next_level" });
                    }
                    this.openVipStore("tv_troll_gate");
                    return;
                }
                this.selectedTrollLevel = next;
                this.startLevel(next, true, false);
            } else if (this.selectedLevel === 99 && this.act2Unlocked) {
                this.isTrollMode = false;
                this.isAct2Mode = true;
                const targetAct2Idx = Math.max(0, Math.min(49, (this.unlockedAct2Levels || 1) - 1));
                if (this.isLevelLockedByTvDemo(targetAct2Idx, false, true)) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: 101 + targetAct2Idx, source: "next_level" });
                    }
                    this.openVipStore("tv_level_gate");
                    return;
                }
                this.selectedAct2Level = targetAct2Idx;
                this.selectedAct2WorldFilter = Math.min(4, Math.floor(targetAct2Idx / 10));
                this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
                this.startLevel(targetAct2Idx, false, true);
            } else {
                const next = Math.min(99, this.selectedLevel + 1);
                if (this.isLevelLockedByTvDemo(next, false, false)) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("tv_paywall_shown", { level: next + 1, source: "next_level" });
                    }
                    this.openVipStore("tv_level_gate");
                    return;
                }
                this.selectedLevel = next;
                this.startLevel(next, false, false);
            }
        });
        document.getElementById("btn-to-map").addEventListener("click", () => this.showMapScreen());
        this.applyLanguage();
        this.updateSettingsUI();
        this.updateProfileDisplay();
    }

    openAct2LockedModal() {
        const modal = document.getElementById("screen-act2-locked");
        if (!modal) return;
        const cleared = Math.min(100, Math.max(0, (this.starsPerLevel || []).filter((s) => s > 0).length, Math.max(0, (this.unlockedLevels || 1) - 1)));
        const pct = Math.min(100, Math.round((cleared / 100) * 100));
        const fill = document.getElementById("act2-locked-progress-fill");
        const txt = document.getElementById("act2-locked-progress-text");
        if (fill) fill.style.width = `${pct}%`;
        if (txt) {
            const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
            txt.textContent = t("act2ProgressFmt", { n: cleared }) || `İlerleme: ${cleared} / 100 Bölüm (%${pct})`;
        }
        if (typeof window.applyMarinextExtendedUI === "function") {
            window.applyMarinextExtendedUI(this);
        }
        modal.classList.remove("hidden");
    }

    startAct2CelebrationAnim() {
        this.stopAct2CelebrationAnim();
        const canvas = document.getElementById("act2-cel-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(1.5, window.devicePixelRatio || 1);
        const resize = () => {
            const w = Math.max(320, window.innerWidth || 1280);
            const h = Math.max(240, window.innerHeight || 720);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const palette = ["#ffd166", "#00f2fe", "#c77dff", "#06d6a0", "#ff2a85"];
        const sparks = [];
        const stars = Array.from({ length: 48 }, (_, i) => ({
            angle: (i / 48) * Math.PI * 2,
            dist: 90 + (i % 6) * 65,
            speed: 0.008 + (i % 5) * 0.003,
            r: 1.5 + (i % 3) * 0.9,
            color: palette[i % palette.length]
        }));

        const spawnBurst = (bx, by, count = 24) => {
            const baseCol = palette[Math.floor(Math.random() * palette.length)];
            for (let i = 0; i < count; i++) {
                const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
                const spd = 2.0 + Math.random() * 4.4;
                sparks.push({
                    x: bx,
                    y: by,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 0.6,
                    life: 1,
                    decay: 0.015 + Math.random() * 0.015,
                    r: 2 + Math.random() * 2.4,
                    color: i % 3 === 0 ? "#ffffff" : baseCol
                });
            }
        };

        const w0 = window.innerWidth || 1280;
        const h0 = window.innerHeight || 720;
        spawnBurst(w0 * 0.22, h0 * 0.28, 26);
        spawnBurst(w0 * 0.78, h0 * 0.26, 26);

        let tick = 0;
        const step = () => {
            const modal = document.getElementById("screen-act2-celebration");
            if (!modal || modal.classList.contains("hidden")) {
                this._act2CelAnimId = null;
                return;
            }
            const w = window.innerWidth || 1280;
            const h = window.innerHeight || 720;
            if (Math.abs(canvas.width - Math.round(w * dpr)) > 8) resize();

            ctx.clearRect(0, 0, w, h);
            tick++;

            const cx = w / 2;
            const cy = h / 2;
            for (let ring = 0; ring < 3; ring++) {
                const radius = Math.min(w, h) * (0.28 + ring * 0.13) + Math.sin(tick * 0.03 + ring) * 8;
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(tick * (ring % 2 === 0 ? 0.006 : -0.008) + ring);
                ctx.strokeStyle = ring === 0 ? "rgba(0, 242, 254, 0.22)" : (ring === 1 ? "rgba(199, 125, 255, 0.20)" : "rgba(255, 209, 102, 0.18)");
                ctx.lineWidth = 2.2;
                ctx.setLineDash([18, 14]);
                ctx.beginPath();
                ctx.arc(0, 0, radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            for (const st of stars) {
                st.angle += st.speed;
                const sx = cx + Math.cos(st.angle) * (st.dist * (w / 1050));
                const sy = cy + Math.sin(st.angle) * (st.dist * (h / 760));
                ctx.globalAlpha = 0.55 + 0.4 * Math.sin(tick * 0.07 + st.angle);
                ctx.fillStyle = st.color;
                ctx.beginPath();
                ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;

            if (tick % 42 === 0 && sparks.length < 180) {
                const edgeX = Math.random() < 0.5 ? w * (0.12 + Math.random() * 0.22) : w * (0.66 + Math.random() * 0.22);
                const edgeY = h * (0.16 + Math.random() * 0.48);
                spawnBurst(edgeX, edgeY, 22);
            }

            for (let i = sparks.length - 1; i >= 0; i--) {
                const sp = sparks[i];
                sp.x += sp.vx;
                sp.y += sp.vy;
                sp.vy += 0.045;
                sp.vx *= 0.985;
                sp.life -= sp.decay;
                if (sp.life <= 0) {
                    sparks.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = Math.max(0, sp.life);
                ctx.fillStyle = sp.color;
                ctx.beginPath();
                ctx.arc(sp.x, sp.y, sp.r * sp.life + 0.6, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;

            this._act2CelAnimId = requestAnimationFrame(step);
        };
        this._act2CelAnimId = requestAnimationFrame(step);
    }

    stopAct2CelebrationAnim() {
        if (this._act2CelAnimId) {
            cancelAnimationFrame(this._act2CelAnimId);
            this._act2CelAnimId = null;
        }
    }

    openAct2CelebrationModal(firstUnlock = false, opts = {}) {
        const modal = document.getElementById("screen-act2-celebration");
        if (!modal) return;
        this._celFromLevel100Victory = Boolean(opts && opts.fromLevel100Victory);
        if (window.sfx && typeof window.sfx.celebrationFanfare === "function") {
            window.sfx.celebrationFanfare();
        }
        if (typeof window.applyMarinextExtendedUI === "function") {
            window.applyMarinextExtendedUI(this);
        }
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const rewardsEl = document.getElementById("act2-cel-rewards");
        if (rewardsEl) {
            const key = !this.act2CelebrationClaimed ? "act2CelRewardsHtml" : "act2CelReplayRewardsHtml";
            const html = t(key);
            if (html) rewardsEl.innerHTML = html;
        }
        const stayBtn = document.getElementById("btn-close-act2-celebration");
        if (stayBtn) {
            stayBtn.textContent = t(this._celFromLevel100Victory ? "act2CelToSummaryBtn" : "act2CelStayBtn")
                || (this._celFromLevel100Victory ? "📊 ZAFER ÖZETİNE DEVAM ET" : "HARİTADA KAL");
        }
        modal.classList.remove("hidden");
        this.startAct2CelebrationAnim();
    }

    openLanguageModal() {
        const grid = document.getElementById("lang-options-grid");
        if (grid) {
            grid.innerHTML = "";
            const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

            // 0. Automatic Device / Phone Language Option (Default Active!)
            const detectedCode = this.detectDeviceLanguage();
            const detectedMeta = LANGUAGES.find((l) => l.code === detectedCode) || LANGUAGES[1];
            const autoCard = document.createElement("div");
            autoCard.className = `lang-option-card lang-auto-card ${this.langAuto ? "selected" : ""}`;
            autoCard.style.gridColumn = "1 / -1";
            const autoTitle = t("langAutoTitle", { native: detectedMeta.native }) || `📱 Otomatik — Telefon / Cihaz Dili (${detectedMeta.native})`;
            const autoSub = t("langAutoSub", { badge: detectedMeta.badge }) || `Cihazınızın diline göre otomatik değişir • Algılanan: ${detectedMeta.badge}`;
            autoCard.innerHTML = `
                <div class="lang-option-square">📱</div>
                <div class="lang-option-text">
                    <span class="lang-option-native">${autoTitle}</span>
                    <span class="lang-option-sub">${autoSub}</span>
                </div>
            `;
            autoCard.addEventListener("click", () => {
                this.langAuto = true;
                this.lang = this.detectDeviceLanguage();
                this.saveProgress();
                window.sfx.emerald();
                this.applyLanguage();
                this.openLanguageModal();
            });
            grid.appendChild(autoCard);

            LANGUAGES.forEach((l) => {
                const isSelected = !this.langAuto && l.code === this.lang;
                const card = document.createElement("div");
                card.className = `lang-option-card ${isSelected ? "selected" : ""}`;
                const subName = this.lang === "tr" ? l.trName : l.native;
                card.innerHTML = `
                    <div class="lang-option-square">${l.icon}</div>
                    <div class="lang-option-text">
                        <span class="lang-option-native">${l.native}</span>
                        <span class="lang-option-sub">👅 ${subName} (${l.badge})</span>
                    </div>
                `;
                card.addEventListener("click", () => {
                    this.langAuto = false;
                    this.lang = l.code;
                    this.saveProgress();
                    window.sfx.emerald();
                    this.applyLanguage();
                    this.openLanguageModal();
                });
                grid.appendChild(card);
            });
        }
        document.getElementById("screen-language").classList.remove("hidden");
    }

    invalidateHudCache() {
        this._lastHudKey = "";
        this._hudKeyCp = "";
        this._hudKeyHearts = "";
        this._hudKeyTitle = "";
        this._hudKeyBadges = "";
        this._hudKeyWallet = "";
        this._hudKeyQuota = "";
        this._hudKeyTimer = "";
        this._hudKeyBoss = "";
        this._lastCanFireUi = null;
    }

    applyLanguage() {
        this.invalidateHudCache();
        if (this.langAuto) {
            this.lang = this.detectDeviceLanguage();
        }
        if (typeof window.isDefaultPlayerName === "function" && window.isDefaultPlayerName(this.playerName)) {
            this.playerName = window.getLocalizedDefaultPlayerName(this.lang);
        }
        if (document.documentElement) {
            document.documentElement.lang = this.lang;
        }
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const langMeta = LANGUAGES.find((l) => l.code === this.lang) || LANGUAGES[1];

        const setTxt = (id, txt) => {
            const el = document.getElementById(id);
            if (el && txt !== undefined) el.textContent = txt;
        };
        const setHtml = (id, html) => {
            const el = document.getElementById(id);
            if (el && html !== undefined) el.innerHTML = html;
        };

        setTxt("map-lang-code", this.langAuto ? `📱${langMeta.badge}` : langMeta.badge);
        setTxt("hud-lang-code", this.langAuto ? `📱${langMeta.badge}` : langMeta.badge);

        const charBtnMap = {
            tr: { open: "👤 KARAKTER DEĞİŞTİR (✪)", main: "👤 KARAKTER DEĞİŞTİR (✪ COİN)", hud: "👤 Karakter", title: "👤 KARAKTER DEĞİŞTİRME & GERÇEKÇİ KIYAFET / YÜZ STÜDYOSU", preview: "CANLI KIYAFET & YÜZ TİPİ ÖNİZLEME", close: "SEÇİMİ KAYDET VE DÖN ✓" },
            en: { open: "👤 CHANGE CHARACTER (✪)", main: "👤 CHANGE CHARACTER (✪ COIN)", hud: "👤 Character", title: "👤 CHARACTER & REALISTIC OUTFIT / FACE STUDIO", preview: "LIVE OUTFIT & FACE PREVIEW", close: "SAVE & RETURN ✓" },
            ru: { open: "👤 СМЕНИТЬ ГЕРОЯ (✪)", main: "👤 СМЕНИТЬ ГЕРОЯ (✪ МОНЕТЫ)", hud: "👤 Герой", title: "👤 СМЕНА ПЕРСОНАЖА, КОСТЮМА И ЛИЦА", preview: "ПРЕДПРОСМОТР КОСТЮМА И ЛИЦА", close: "СОХРАНИТЬ И ВЫЙТИ ✓" },
            it: { open: "👤 CAMBIA PERSONAGGIO (✪)", main: "👤 CAMBIA PERSONAGGIO (✪ MONETE)", hud: "👤 Eroe", title: "👤 STUDIO PERSONAGGIO, ABITO E VOLTO", preview: "ANTEPRIMA ABITO E VOLTO", close: "SALVA E TORNA ✓" },
            es: { open: "👤 CAMBIAR PERSONAJE (✪)", main: "👤 CAMBIAR PERSONAJE (✪ MONEDAS)", hud: "👤 Héroe", title: "👤 ESTUDIO DE PERSONAJE, TRAJE Y ROSTRO", preview: "VISTA PREVIA DE TRAJE Y ROSTRO", close: "GUARDAR Y VOLVER ✓" },
            fr: { open: "👤 CHANGER DE HÉROS (✪)", main: "👤 CHANGER DE HÉROS (✪ PIÈCES)", hud: "👤 Héros", title: "👤 STUDIO DE PERSONNAGE, TENUE ET VISAGE", preview: "APERÇU TENUE ET VISAGE", close: "ENREGISTRER ET RETOUR ✓" },
            ko: { open: "👤 캐릭터 변경 (✪)", main: "👤 캐릭터 변경 (✪ 코인)", hud: "👤 캐릭터", title: "👤 캐릭터 의상 및 얼굴 변경 스튜디오", preview: "실시간 의상 & 얼굴 미리보기", close: "저장 후 돌아가기 ✓" },
            zh: { open: "👤 更换角色 (✪)", main: "👤 更换角色 (✪ 金币)", hud: "👤 角色", title: "👤 角色服装与脸型更换工作室", preview: "服装与脸型实时预览", close: "保存并返回 ✓" },
            ja: { open: "👤 キャラ変更 (✪)", main: "👤 キャラ変更 (✪ コイン)", hud: "👤 キャラ", title: "👤 キャラクター衣装＆顔タイプ変更スタジオ", preview: "衣装＆顔ライブプレビュー", close: "保存して戻る ✓" }
        };
        const cDict = charBtnMap[this.lang] || charBtnMap.en || charBtnMap.tr;
        setTxt("btn-open-character", cDict.open);
        setTxt("btn-character-main", cDict.main);
        setTxt("btn-hud-character", cDict.hud);
        setTxt("char-modal-title", cDict.title);
        setTxt("char-preview-title", cDict.preview);
        setTxt("btn-close-character", cDict.close);

        document.title = d.gameTitle;
        setTxt("map-game-title", d.gameTitle);
        setTxt("map-season-badge", d.seasonBadge);
        setTxt("map-profile-tag", d.profileTag);
        setTxt("hud-profile-tag", d.hudProfileTag);
        setTxt("map-emerald-label", d.emeraldLabel);
        setTxt("hud-emerald-label", d.hudEmeraldLabel);
        setTxt("map-coin-label", d.coinLabel);
        setTxt("map-hearts-text", d.heartsText);
        setTxt("map-troll-badge", d.trollBadge);
        setTxt("hud-troll-badge", d.trollBadge);

        setTxt("btn-open-customize", d.btnOpenCustomize);
        setTxt("btn-hud-customize", d.btnHudCustomize);
        setTxt("btn-open-shop", d.btnOpenShop);
        setTxt("btn-play-level", d.btnPlayLevel);
        setTxt("btn-customize-main", d.btnCustomizeMain);
        setTxt("btn-unlock-all", d.btnUnlockAll);
        const tvHint = this.isAndroidTvMode() && window.getMarinextBillingText
            ? window.getMarinextBillingText(this.lang, "tvControlsHint")
            : "";
        setHtml("map-controls-hint", tvHint || d.controlsHint);
        if (d.previewFeatures) {
            setHtml("preview-features", d.previewFeatures);
        }

        setTxt("cust-modal-title", d.custTitle);
        setHtml("cust-modal-sub", d.custSub);
        setTxt("cust-preview-title", d.custPreview);
        setTxt("btn-close-customize", d.btnCloseCustomize);

        setTxt("shop-modal-title", d.shopTitle);
        setTxt("shop-modal-sub", d.shopSub);
        setTxt("btn-close-shop", d.btnCloseShop);

        setTxt("settings-modal-title", d.settingsTitle);
        setTxt("settings-subtitle", d.settingsSub);
        setTxt("settings-sfx-label", d.sfxLabel);
        setTxt("settings-music-label", d.musicLabel);
        setTxt("settings-fps-label", d.fpsLabel);
        setTxt("settings-fps-text", d.fpsText);
        setTxt("btn-settings-restart-level", d.btnRestartLevel);
        setTxt("btn-settings-reset-all", d.btnResetAll);
        const changelogBtnMap = {
            tr: "📋 Sürüm Notları & Yenilikler (Changelog)",
            en: "📋 Release Notes & What's New",
            ko: "📋 업데이트 내역 & 새 기능",
            ja: "📋 更新履歴＆新機能",
            zh: "📋 更新日志与新特性",
            ru: "📋 Список изменений и новинки",
            es: "📋 Notas de versión y novedades",
            fr: "📋 Notes de version et nouveautés",
            it: "📋 Note di rilascio e novità"
        };
        setTxt("btn-open-changelog", changelogBtnMap[this.lang] || changelogBtnMap.en || changelogBtnMap.tr);
        const updateLinkMap = {
            tr: "📋 Tüm Sürüm Notlarını & Yenilikleri İncele ↗",
            en: "📋 View Full Release Notes & What's New ↗",
            ru: "📋 Полный список изменений и новинки ↗",
            it: "📋 Note di rilascio complete e novità ↗",
            es: "📋 Ver notas de la versión completas ↗",
            fr: "📋 Consulter les notes de mise à jour ↗",
            ko: "📋 전체 업데이트 내역 및 패치노트 확인 ↗",
            zh: "📋 查看完整更新日志与新特性 ↗",
            ja: "📋 すべての更新履歴と新機能を確認 ↗"
        };
        setTxt("link-update-changelog", updateLinkMap[this.lang] || updateLinkMap.en || updateLinkMap.tr);
        setTxt("btn-close-settings", d.btnCloseSettings);

        setTxt("lang-modal-title", d.langModalTitle);
        setTxt("lang-modal-sub", d.langModalSub);
        setTxt("btn-close-lang", d.btnCloseLang);

        setTxt("profile-name-label", d.profileNameLabel);
        setTxt("profile-attr-title", d.profileAttrTitle);
        setTxt("profile-picker-title", d.profilePickerTitle);
        setTxt("btn-close-profile", d.btnCloseProfile);

        setTxt("troll-modal-pill", d.trollModalPill);
        setTxt("troll-modal-title", d.trollModalTitle);
        setHtml("troll-modal-sub", d.trollModalSub);
        setTxt("btn-play-troll", d.btnPlayTroll);
        setTxt("btn-unlock-all-troll", d.btnUnlockAllTroll);
        setTxt("btn-close-troll", d.btnCloseTroll);

        setTxt("modal-stat-emerald-label", d.emeraldLabel);
        setTxt("modal-stat-coin-label", d.coinLabel);
        setTxt("modal-stat-score-label", d.scoreLabel);
        setTxt("btn-resume", d.btnResume);
        setTxt("btn-next-level", d.btnNextLevel);
        setTxt("btn-modal-customize", d.btnOpenCustomize);
        setTxt("btn-restart", d.btnRestart);
        setTxt("btn-to-map", d.btnToMap);
        setTxt("hud-checkpoint", d.checkpointActive);

        if (this.state === "paused") {
            setTxt("modal-title", d.pauseTitle);
            setTxt("modal-subtitle", d.pauseSub);
        } else if (this.state === "gameover") {
            if (this._isTimeExpiredModal) {
                const tUiExp = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                setTxt("modal-title", tUiExp("timeExpiredTitle") || "⏰ SÜRE DOLDU!");
                setTxt("modal-subtitle", tUiExp("timeExpiredSub") || "Süre bitti! Ek süre alarak kaldığın yerden devam edebilirsin.");
            } else {
                setTxt("modal-title", d.gameOverTitle);
                setTxt("modal-subtitle", d.gameOverSub);
            }
        } else if (this.state === "victory") {
            setTxt("modal-title", d.victoryTitle);
        }
        if (typeof this.syncModalTvPadCtaUI === "function") {
            this.syncModalTvPadCtaUI();
        }

        if (d.tabs) {
            const tabBtns = document.querySelectorAll("#screen-customize .cust-tab");
            tabBtns.forEach((btn, idx) => {
                if (d.tabs[idx]) btn.textContent = d.tabs[idx];
            });
        }

        if (typeof window.applyMarinextExtendedUI === "function") {
            window.applyMarinextExtendedUI(this);
        }

        this.updateTournamentStripUI();
        this.updateVipEntryButtonsUI();

        this.buildWorldFilterTabs();
        this.buildTrollTierFilterTabs();

        const activeIdx = this.isAct2Mode ? this.selectedAct2Level : (this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel);
        const activeLoc = this.getLocalizedLevelInfo(activeIdx, this.isTrollMode, this.isAct2Mode);
        setTxt("hud-level-name", activeLoc.name);

        this._lastHudKey = null;
        this.updateSettingsUI();
        this.updateProfileDisplay();
        this.updateCloudStatusUI();
        this.updateAdConsentUI();
        this.updateMapUI();
        this.updateTrollMapUI();

        this.renderCharacterItems();
        this.renderCustomizeItems();
        const shopScreen = document.getElementById("screen-shop");
        if (shopScreen && !shopScreen.classList.contains("hidden")) {
            this.openShop();
        }
        const lbScreen = document.getElementById("screen-leaderboard");
        if (lbScreen && !lbScreen.classList.contains("hidden")) {
            this.renderLeaderboardUI();
        }
        const profScreen = document.getElementById("screen-profile");
        if (profScreen && !profScreen.classList.contains("hidden")) {
            this.openProfileModal();
        }

        this.applyRateModalLanguage();
        this.updateVipEntryButtonsUI();
        const vipScreen = document.getElementById("screen-vip-store");
        if (vipScreen && !vipScreen.classList.contains("hidden")) {
            this.renderVipStoreUI();
        }
        if (this.player) {
            this.updateHUD();
        }
        this.syncInputModeHUD();
        this.updateGuideToggleUI();
        if (window.MarinextTvPad && typeof window.MarinextTvPad.syncAllLocalizedLabels === "function") {
            window.MarinextTvPad.syncAllLocalizedLabels();
        }
        const achToastEl = document.getElementById("achievement-toast");
        if (achToastEl && !achToastEl.classList.contains("hidden") && this._lastAchievementShown) {
            this.showAchievementBanner(this._lastAchievementShown);
        }
    }

    updateGuideToggleUI() {
        const btn = document.getElementById("btn-toggle-guide");
        if (!btn) return;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const hidden = Boolean(this.guideHidden);
        btn.classList.toggle("guide-collapsed", hidden);
        btn.textContent = hidden
            ? (t("guideOpenBtn") || "💡 Rehberi Aç")
            : (t("guideCloseBtn") || "💡 Rehberi Kapat ✕");
        const showBtn = !this.isTrollMode && !this.isAct2Mode && this.selectedLevel === 0 && this.state === "playing";
        btn.classList.toggle("hidden", !showBtn);
    }

    applyRateModalLanguage() {
        const lang = this.lang || "en";
        const titleEl = document.getElementById("rate-modal-title");
        const descEl = document.getElementById("rate-modal-desc");
        const btnRate = document.getElementById("btn-action-rate-now");
        const btnFeedback = document.getElementById("btn-action-rate-feedback");
        const btnLater = document.getElementById("btn-action-rate-later");

        if (titleEl && typeof window.getMarinextUiText === "function") {
            titleEl.textContent = window.getMarinextUiText(lang, "rateModalTitle");
        }
        if (descEl && typeof window.getMarinextUiText === "function") {
            descEl.textContent = window.getMarinextUiText(lang, "rateModalDesc");
        }
        if (btnRate && typeof window.getMarinextUiText === "function") {
            btnRate.textContent = window.getMarinextUiText(lang, "btnRateNow");
        }
        if (btnFeedback && typeof window.getMarinextUiText === "function") {
            btnFeedback.textContent = window.getMarinextUiText(lang, "btnRateFeedback");
        }
        if (btnLater && typeof window.getMarinextUiText === "function") {
            btnLater.textContent = window.getMarinextUiText(lang, "btnRateLater");
        }
    }

    updateProfileDisplay() {
        const av = PROFILE_AVATARS.find((a) => a.id === this.selectedAvatarId) || PROFILE_AVATARS[0];
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const avTitle = window.getLocalizedAvatarTitle ? window.getLocalizedAvatarTitle(av, this.lang) : av.title;

        const applyFrame = (el) => {
            if (!el) return;
            el.textContent = av.icon;
            el.style.background = av.bg;
            el.style.borderColor = av.border;
        };

        applyFrame(document.getElementById("map-profile-avatar"));
        applyFrame(document.getElementById("hud-profile-avatar"));
        applyFrame(document.getElementById("profile-hero-avatar"));

        const mapName = document.getElementById("map-profile-name");
        if (mapName) mapName.textContent = this.playerName;
        const hudName = document.getElementById("hud-profile-name");
        if (hudName) hudName.textContent = this.playerName;
        const heroTitle = document.getElementById("profile-hero-title");
        const lvlWord = t("profileLevelWord") || "Seviye";
        if (heroTitle) heroTitle.textContent = `${avTitle} • ${lvlWord} ${this.unlockedLevels}`;
    }

    openProfileModal() {
        this.updateProfileDisplay();
        this.updateCloudStatusUI();
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

        const nameInput = document.getElementById("profile-name-input");
        if (nameInput) {
            nameInput.value = this.playerName;
        }

        // Populate Character Attributes (Karakter Özellikleri)
        const upg = this.getPlayerUpgrades();
        const maxHearts = 3 + upg.extraHearts;
        const maxJumps = 2 + (upg.extraJumps || 0);
        const speedPct = upg.speedBonus
            ? (t("profileSpeedHyper") || "%118 (Hiper-Hız)")
            : (t("profileSpeedStd") || "%100 (Standart)");

        const getCustTitle = (cat, val, fallback) => {
            const raw = CUSTOMIZE_CATALOG.find((i) => i.category === cat && i.value === val);
            if (!raw) return fallback;
            const loc = window.getLocalizedCustomizeItem ? window.getLocalizedCustomizeItem(raw, this.lang) : raw;
            return loc.title || fallback;
        };

        const skinTitle = getCustTitle("skin", this.equippedSkin, "Gölge Mavisi");
        const helmetTitle = getCustTitle("helmet", this.equippedHelmet, "Şövalye Tepeliği");
        const gearTitle = getCustTitle("backGear", this.equippedBackGear, "Plazma Katana");
        const visorTitle = getCustTitle("visor", this.equippedVisor, "Klasik Vizör");
        const auraTitle = getCustTitle("aura", this.equippedAura, "Aura Yok");

        const specialPowers = [
            t("powerDoubleJump") || "Çift/Üçlü Zıplama",
            t("powerWallJump") || "Duvar Zıplaması"
        ];
        if (upg.startShield) specialPowers.push(t("powerShield") || "🛡 Başlangıç Kalkanı");
        if (upg.startFire) specialPowers.push(t("powerFire") || "🔥 Plazma Ateşi");
        if (upg.hasMagnet) specialPowers.push(t("powerMagnet") || "🧲 Zümrüt Mıknatısı");

        const totalStars = this.starsPerLevel.reduce((a, b) => a + b, 0);
        const heartsWord = t("profileHeartsWord") || "Can";
        const runWord = t("profileRunWord") || "Koşu";
        const jumpWord = t("profileJumpWord") || "Zıplama";
        const stageWord = t("profileStageWord") || "Bölüm";

        const attrGrid = document.getElementById("profile-attributes-grid");
        if (attrGrid) {
            attrGrid.innerHTML = `
                <div class="profile-stat-item">
                    <span>${t("profileStatHpArmor") || "❤️ MAKSİMUM CAN & ZIRH"}</span>
                    <strong>${"♥".repeat(maxHearts)} (${maxHearts} ${heartsWord}) • ${skinTitle}</strong>
                </div>
                <div class="profile-stat-item">
                    <span>${t("profileStatSpeedJump") || "⚡ HIZ & ZIPLAMA YETENEĞİ"}</span>
                    <strong>${runWord}: ${speedPct} • ${maxJumps}x ${jumpWord}</strong>
                </div>
                <div class="profile-stat-item">
                    <span>${t("profileStatHelmetGear") || "⚔️ MİĞFER & SIRT SİLAHI"}</span>
                    <strong>${helmetTitle} • ${gearTitle}</strong>
                </div>
                <div class="profile-stat-item">
                    <span>${t("profileStatVisorAura") || "✨ VİZÖR & AURA EFEKTİ"}</span>
                    <strong>${visorTitle} • ${auraTitle}</strong>
                </div>
                <div class="profile-stat-item">
                    <span>${t("profileStatPowers") || "🔥 AKTİF ÖZEL GÜÇLER"}</span>
                    <strong>${specialPowers.join(", ")}</strong>
                </div>
                <div class="profile-stat-item">
                    <span>${t("profileStatProgress") || "🏆 İLERLEME & SERVET"}</span>
                    <strong>${stageWord}: ${this.unlockedLevels}/100 • ★ ${totalStars}/300 • ${this.walletEmeralds} ❖ • ${this.walletCoins} ◆</strong>
                </div>
            `;
        }

        // Populate 30 Distinct Profile Pictures
        const avatarsGrid = document.getElementById("profile-avatars-grid");
        if (avatarsGrid) {
            avatarsGrid.innerHTML = "";
            PROFILE_AVATARS.forEach((av) => {
                const avTitle = window.getLocalizedAvatarTitle ? window.getLocalizedAvatarTitle(av, this.lang) : av.title;
                const card = document.createElement("div");
                const isSelected = av.id === this.selectedAvatarId;
                card.className = `avatar-option-card ${isSelected ? "selected" : ""}`;
                card.style.background = av.bg;
                if (!isSelected) {
                    card.style.borderColor = av.border;
                }
                card.title = avTitle;
                card.innerHTML = `
                    <div class="avatar-option-icon">${av.icon}</div>
                    <div class="avatar-option-label">${avTitle}</div>
                `;
                card.addEventListener("click", () => {
                    this.selectedAvatarId = av.id;
                    this.saveProgress();
                    window.sfx.emerald();
                    this.openProfileModal();
                });
                avatarsGrid.appendChild(card);
            });
        }

        document.getElementById("screen-profile").classList.remove("hidden");
    }

    updateSettingsUI() {
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const sfxText = document.getElementById("sfx-status-text");
        if (sfxText) {
            sfxText.textContent = window.sfx.sfxMuted ? `${d.offText} 🔇` : `${d.onText} 🔊`;
            sfxText.style.color = window.sfx.sfxMuted ? "#ff2a85" : "#06d6a0";
            sfxText.className = `settings-badge-status ${window.sfx.sfxMuted ? "status-off" : "status-on"}`;
        }
        const musicText = document.getElementById("music-status-text");
        if (musicText) {
            musicText.textContent = window.sfx.musicMuted ? `${d.offText} 🔇` : `${d.onText} 🎵`;
            musicText.style.color = window.sfx.musicMuted ? "#ff2a85" : "#06d6a0";
            musicText.className = `settings-badge-status ${window.sfx.musicMuted ? "status-off" : "status-on"}`;
        }
        const fpsText = document.getElementById("settings-fps-text");
        if (fpsText) {
            if (this.targetFps === "auto") {
                fpsText.textContent = t("fpsAuto") || "OTOMATİK (ÖNERİLEN) ⚡";
                fpsText.style.color = "#06d6a0";
            } else if (this.targetFps === 120) {
                fpsText.textContent = t("fps120") || "120 FPS (ULTRA AKICI) ⚡";
                fpsText.style.color = "#00f2fe";
            } else if (this.targetFps === 60) {
                fpsText.textContent = t("fps60") || "60 FPS (DENGELİ) ⚙️";
                fpsText.style.color = "#ffd166";
            } else {
                fpsText.textContent = t("fps30") || "30 FPS (YAVAŞ CİHAZ / GÜÇ TASARRUFU) 🔋";
                fpsText.style.color = "#06d6a0";
            }
        }
        const qualityLabel = document.getElementById("settings-quality-label");
        const qualityText = document.getElementById("settings-quality-text");
        const qualityBtn = document.getElementById("btn-toggle-quality");
        if (window.MARINEXT_QUALITY_I18N) {
            const qCat = window.MARINEXT_QUALITY_I18N[this.lang] || window.MARINEXT_QUALITY_I18N.en;
            if (qCat) {
                if (qualityLabel) qualityLabel.textContent = qCat.label;
                if (qualityBtn && qCat.tooltip) qualityBtn.setAttribute("title", qCat.tooltip);
            }
        }
        if (qualityText) {
            qualityText.textContent = this.getQualityModeLabel();
            const qTier = (this.perfConfig && this.perfConfig.tier) || "balanced";
            qualityText.style.color = qTier === "ultra" ? "#00f2fe" : (qTier === "lite" ? "#06d6a0" : "#ffd166");
        }
        const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
        const tvAssistLabelEl = document.getElementById("settings-tv-assist-label");
        const tvAssistTextEl = document.getElementById("settings-tv-assist-text");
        if (tvAssistLabelEl) tvAssistLabelEl.textContent = bt("settingsTvAssistLabel") || "🎯 TV Kumanda Modu";
        if (tvAssistTextEl && window.MarinextTV) {
            const am = window.MarinextTV.tvRemoteAssistMode || "smart_arc";
            tvAssistTextEl.textContent = am === "auto_run"
                ? (bt("assistAutoRun") || "OTOMATİK KOŞU ↻")
                : (am === "classic" ? (bt("assistClassic") || "KLASİK KUMANDA ↻") : (bt("assistSmartArc") || "AKILLI YAYLI ZIPLAMA ↻"));
            tvAssistTextEl.style.color = am === "auto_run" ? "#ffd166" : (am === "smart_arc" ? "#06d6a0" : "#38bdf8");
        }
        const uiT = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
        const gamepadAbLabelEl = document.getElementById("settings-gamepad-ab-label");
        if (gamepadAbLabelEl) {
            const lbl = uiT("settingsGamepadAbLabel");
            if (lbl) gamepadAbLabelEl.textContent = lbl;
        }
        const gamepadAbTextEl = document.getElementById("settings-gamepad-ab-text");
        if (gamepadAbTextEl) {
            const abMode = (window.MarinextTV && typeof window.MarinextTV.getGamepadAbSwapMode === "function")
                ? window.MarinextTV.getGamepadAbSwapMode()
                : "auto";
            gamepadAbTextEl.textContent = abMode === "on"
                ? (uiT("gamepadAbNintendo") || "NİNTENDO B↔A ↻")
                : (abMode === "off" ? (uiT("gamepadAbStandard") || "STANDART A/B ↻") : (uiT("gamepadAbAuto") || "OTOMATİK ↻"));
            gamepadAbTextEl.style.color = abMode === "on" ? "#06d6a0" : (abMode === "off" ? "#ffd166" : "#38bdf8");
        }
        const setTxtBt = (id, key) => { const el = document.getElementById(id); const val = bt(key); if (el && val) el.textContent = val; };
        setTxtBt("btn-map-tv-pad", "btnMapTvPad");
        setTxtBt("settings-tv-pad-label", "settingsTvPadLabel");
        setTxtBt("settings-mobile-pad-label", "settingsMobilePadLabel");
        setTxtBt("tv-pad-modal-title", "tvPadModalTitle");
        setTxtBt("tv-pad-modal-sub", "tvPadModalSub");
        setTxtBt("tv-pad-pin-label", "tvPadPinLabel");
        setTxtBt("tv-pad-url-label", "tvPadUrlLabel");
        setTxtBt("btn-tv-pad-newcode", "tvPadNewCodeBtn");
        setTxtBt("btn-tv-pad-disconnect", "tvPadDisconnectBtn");
        setTxtBt("mobile-pad-title", "mobilePadTitle");
        setTxtBt("mobile-pad-sub", "mobilePadSub");
        setTxtBt("btn-mpad-connect", "mobilePadConnectBtn");
        setTxtBt("btn-mpad-disconnect", "mobilePadDisconnectBtn");
        setTxtBt("btn-mpad-menu-toggle", "mobilePadMenuBtn");
        setTxtBt("btn-mpad-size-toggle", "mpadSizeBtn");
        setTxtBt("mpad-size-title", "mpadSizeTitle");
        setTxtBt("btn-mpad-size-reset", "mpadSizeReset");
        setTxtBt("btn-mpad-size-done", "mpadSizeDone");
        setTxtBt("mpad-pause", "mobilePadPauseBtn");
        setTxtBt("mpad-nav-back", "mobilePadBackBtn");
        setTxtBt("mpad-wifi-text", "mpadWifiWarn");
        setTxtBt("tv-pad-wifi-text", "tvPadWifiWarning");
        setTxtBt("tv-intro-wifi-pill", "tvIntroWifiPill");
        setTxtBt("settings-touch-scale-label", "settingsTouchScaleLabel");
        setTxtBt("btn-settings-touch-scale-reset", "settingsTouchScaleReset");
        setTxtBt("shop-preview-label", "shopPreviewLabel");
        setTxtBt("shop-preview-text", "studioTapPreviewTip");
        if (this.touchControlsScalePct) {
            this.applyTouchControlsScale(this.touchControlsScalePct, false);
        }
        if (typeof this.renderTermsModalUI === "function") this.renderTermsModalUI();
        if (window.MarinextTvPad) {
            if (typeof window.MarinextTvPad.renderHostModalUI === "function") window.MarinextTvPad.renderHostModalUI();
            if (typeof window.MarinextTvPad.renderIntroShowcaseTexts === "function") window.MarinextTvPad.renderIntroShowcaseTexts();
            if (typeof window.MarinextTvPad.syncTvPadMapButtonUI === "function") window.MarinextTvPad.syncTvPadMapButtonUI();
        }
        const displayFps = this._measuredFps || this.getNumericTargetFps() || 60;
        const fpsEl = document.getElementById("hud-fps");
        if (fpsEl) fpsEl.textContent = `⚡ ${displayFps} FPS`;
        const mapFpsEl = document.getElementById("map-fps");
        if (mapFpsEl) mapFpsEl.textContent = `⚡ ${displayFps} FPS`;
        const versionBadgeEl = document.getElementById("settings-version-badge");
        if (versionBadgeEl) {
            let vName = MARINEXT_APP_VERSION_NAME;
            let vCode = MARINEXT_APP_VERSION_CODE;
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAppVersionInfo === "function") {
                try {
                    const vInfo = JSON.parse(window.MarinextCloudBridge.getAppVersionInfo());
                    if (vInfo) {
                        if (vInfo.versionName) vName = String(vInfo.versionName);
                        if (Number.isFinite(Number(vInfo.versionCode))) vCode = Number(vInfo.versionCode);
                    }
                } catch (e) {}
            }
            const tierTag = ((this.perfConfig && this.perfConfig.tier) || "balanced").toUpperCase();
            versionBadgeEl.textContent = `v${vName} (${vCode}) • ${tierTag}`;
        }
        const tvAssistBtn = document.getElementById("btn-toggle-tv-assist");
        if (tvAssistBtn && window.MarinextTV) {
            tvAssistBtn.title = bt("settingsTvAssistLabel") || tvAssistBtn.title;
        }
        if (window.MarinextTvPad && window.MarinextTvPad.clientState !== "connected" && typeof window.MarinextTvPad.renderMobileClientUI === "function") {
            window.MarinextTvPad.setMobileStatus(bt("mobilePadStatusEnterCode") || "");
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(true);
        }
        const muteBtn = document.getElementById("btn-mute");
        if (muteBtn) {
            muteBtn.textContent = (window.sfx.sfxMuted && window.sfx.musicMuted) ? "🔇" : "🔊";
        }
        const channelBadge = document.getElementById("settings-channel-badge");
        if (channelBadge) {
            let curTrack = "";
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getBuildTrack === "function") {
                try {
                    const nat = window.MarinextCloudBridge.getBuildTrack();
                    if (nat) curTrack = nat;
                } catch (e) {}
            }
            if (!curTrack) {
                curTrack = localStorage.getItem("marinext_test_track") || "production";
            }
            channelBadge.className = "settings-channel-badge badge-" + curTrack;
            if (curTrack === "internal") {
                channelBadge.textContent = t("channelInternal") || "🧪 DAHİLİ TEST";
            } else if (curTrack === "production") {
                channelBadge.textContent = t("channelProduction") || "🌐 GENEL MAĞAZA";
            } else {
                channelBadge.textContent = t("channelAlpha") || "🎯 KAPALI TEST";
            }
        }
        const channelPrefix = document.getElementById("settings-channel-prefix");
        if (channelPrefix) {
            channelPrefix.textContent = t("channelPrefix") || "Dağıtım:";
        }
        const btnToggleChannel = document.getElementById("btn-toggle-channel");
        const btnTestAd = document.getElementById("btn-test-ad");
        const btnTestAct2 = document.getElementById("btn-settings-test-act2");
        const diagEl = document.getElementById("settings-analytics-diag");
        const isDev = localStorage.getItem("marinext_dev_mode") === "1";
        if (btnToggleChannel) {
            btnToggleChannel.classList.toggle("hidden", !isDev);
        }
        if (btnTestAd) {
            btnTestAd.classList.toggle("hidden", !isDev || this.isAndroidTvMode());
            btnTestAd.classList.toggle("tv-hide-ad-btn", this.isAndroidTvMode());
        }
        const btnPrivacyConsent = document.getElementById("btn-privacy-consent");
        if (btnPrivacyConsent) {
            btnPrivacyConsent.classList.toggle("tv-hide-ad-btn", this.isAndroidTvMode() || this.hasVipPass());
        }
        if (btnTestAct2) {
            btnTestAct2.classList.toggle("hidden", !isDev);
            const act2On = Boolean(this._devAct2Override);
            const lblEl = document.getElementById("settings-test-act2-label");
            const badgeEl = document.getElementById("settings-test-act2-badge");
            if (lblEl) lblEl.textContent = t("devTestAct2Label") || "🌌 ÖTE EVREN TEST:";
            if (badgeEl) {
                badgeEl.textContent = act2On ? (t("devTestStateOn") || "AÇIK ✓") : (t("devTestStateOff") || "KAPALI");
                badgeEl.style.background = act2On ? "rgba(6, 214, 160, 0.24)" : "rgba(148, 163, 184, 0.18)";
                badgeEl.style.color = act2On ? "#6ee7b7" : "#cbd5e1";
                badgeEl.style.borderColor = act2On ? "#06d6a0" : "rgba(148, 163, 184, 0.5)";
            } else {
                btnTestAct2.textContent = `${t("devTestAct2Label") || "🌌 ÖTE EVREN TEST:"} ${act2On ? (t("devTestStateOn") || "AÇIK ✓") : (t("devTestStateOff") || "KAPALI")}`;
            }
            btnTestAct2.style.borderColor = act2On ? "rgba(6, 214, 160, 0.85)" : "";
        }
        if (diagEl) {
            diagEl.classList.toggle("hidden", !isDev);
            if (isDev) {
                let diagText = "📊 GA4: Web/MP";
                let diagColor = "#93c5fd";
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAnalyticsDiagnosticInfo === "function") {
                    try {
                        const dInfo = JSON.parse(window.MarinextCloudBridge.getAnalyticsDiagnosticInfo());
                        if (dInfo && dInfo.hasInstanceId) {
                            diagText = `📊 GA4: Aktif (ID: ${dInfo.instanceIdPrefix || "?"}…)`;
                            diagColor = "#6ee7b7";
                        } else {
                            diagText = `📊 GA4: Kısıtlı/Beklemede${dInfo && dInfo.error ? " (" + dInfo.error + ")" : " (Family/GMS)"}`;
                            diagColor = "#fcd34d";
                        }
                    } catch (e) {}
                }
                diagEl.textContent = diagText;
                diagEl.style.color = diagColor;
            }
        }
        this.refreshGamepadDiagnosticsUI();
        try {
            const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
            if (this.adMobInitialized && capAdMob && typeof capAdMob.setApplicationMuted === "function") {
                capAdMob.setApplicationMuted({
                    muted: Boolean(window.sfx.sfxMuted && window.sfx.musicMuted)
                });
            }
        } catch (e) {}
    }

    refreshGamepadDiagnosticsUI() {
        const gpEl = document.getElementById("settings-gamepad-diag");
        if (!gpEl) return;
        const isProd = this.getCurrentBuildTrack() === "production" && !this._isPreReleaseBuild;
        const isDev = localStorage.getItem("marinext_dev_mode") === "1";
        const visible = !isProd || isDev;
        gpEl.classList.toggle("hidden", !visible);
        if (!visible) return;
        const mode = (window.MarinextTV && window.MarinextTV.inputMode) || "touch";
        const ticks = (window.MarinextTV && window.MarinextTV._pollTicks) || 0;
        let text = `🎮 GP: ${mode} | rAF:${ticks}`;
        let color = "#93c5fd";
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getGamepadDiagnosticsJson === "function") {
            try {
                const d = JSON.parse(window.MarinextCloudBridge.getGamepadDiagnosticsJson() || "{}");
                const cnt = Number(d.connectedCount) || 0;
                const firstName = (Array.isArray(d.connectedNames) && d.connectedNames[0]) ? String(d.connectedNames[0]).slice(0, 14) : "-";
                const mc = Number(d.motionCount) || 0;
                const kc = Number(d.keyCount) || 0;
                const dx = Number(d.dirX) || 0;
                const dy = Number(d.dirY) || 0;
                text = `🎮 GP:${cnt}(${firstName}) M:${mc} K:${kc} X:${dx} Y:${dy} [${mode}]`;
                color = cnt > 0 ? "#6ee7b7" : "#fcd34d";
            } catch (e) {}
        }
        gpEl.textContent = text;
        gpEl.style.color = color;
    }

    startGamepadDiagnosticsPolling() {
        if (this._gpDiagTimer) {
            clearInterval(this._gpDiagTimer);
            this._gpDiagTimer = null;
        }
        const isProd = this.getCurrentBuildTrack() === "production" && !this._isPreReleaseBuild;
        const isDev = localStorage.getItem("marinext_dev_mode") === "1";
        if (isProd && !isDev) return;
        this.refreshGamepadDiagnosticsUI();
        this._gpDiagTimer = setInterval(() => {
            const modal = document.getElementById("screen-settings");
            if (!modal || modal.classList.contains("hidden")) {
                clearInterval(this._gpDiagTimer);
                this._gpDiagTimer = null;
                return;
            }
            this.refreshGamepadDiagnosticsUI();
        }, 250);
    }

    openInsufficientBalanceModal(currencyType = "gold", missingAmount = 10, itemTitle = "") {
        const modal = document.getElementById("screen-insufficient-balance");
        if (!modal) return;
        const iconEl = document.getElementById("insuff-modal-icon") || document.getElementById("insufficient-icon");
        const titleEl = document.getElementById("insuff-modal-title") || document.getElementById("insufficient-title");
        const descEl = document.getElementById("insuff-modal-desc") || document.getElementById("insufficient-desc");
        const watchBtn = document.getElementById("btn-insuff-watch-ad") || document.getElementById("btn-insufficient-watch-ad");
        const cancelBtn = document.getElementById("btn-insuff-cancel") || document.getElementById("btn-insufficient-cancel");
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

        if (cancelBtn) {
            cancelBtn.textContent = t("insuffCancelBtn") || "Vazgeç";
        }

        window.sfx.blockHit();

        const isVip = this.hasVipPass();
        const vipSkipsLeft = isVip ? this.getRemainingVipAdSkips() : 0;
        const maxQuota = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.dailySkipQuota) || 5;
        const vipInstantReady = isVip && vipSkipsLeft > 0;
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");

        const applyInsufficientRewardBtn = (vipBtnKey, stdBtnKey, rewardTitle, rewardDesc, onGrant) => {
            if (!watchBtn) return;
            if (isVip) {
                watchBtn.classList.remove("tv-hide-ad-btn");
                if (vipSkipsLeft > 0) {
                    watchBtn.disabled = false;
                    watchBtn.style.opacity = "1";
                    watchBtn.textContent = bt(vipBtnKey, { left: vipSkipsLeft, max: maxQuota })
                        || `⚡ VIP ANINDA HEDİYE AL (${vipSkipsLeft}/${maxQuota})`;
                    watchBtn.onclick = () => {
                        this.triggerOptionalRewardOrVipSkip(
                            `insufficient_${currencyType}`,
                            rewardTitle,
                            rewardDesc,
                            onGrant
                        );
                    };
                } else {
                    watchBtn.disabled = true;
                    watchBtn.style.opacity = "0.58";
                    watchBtn.textContent = bt("btnVipQuotaExhausted", { max: maxQuota })
                        || `✅ Bugünkü VIP Hediye Hakkı Doldu (0/${maxQuota})`;
                    watchBtn.onclick = null;
                }
            } else {
                watchBtn.disabled = false;
                watchBtn.style.opacity = "1";
                watchBtn.classList.toggle("tv-hide-ad-btn", this.isAndroidTvMode());
                watchBtn.textContent = t(stdBtnKey);
                watchBtn.onclick = () => {
                    this.triggerOptionalRewardOrVipSkip(
                        `insufficient_${currencyType}`,
                        rewardTitle,
                        rewardDesc,
                        onGrant
                    );
                };
            }
        };

        if (currencyType === "emerald") {
            if (iconEl) iconEl.textContent = "❖";
            if (titleEl) titleEl.textContent = t("insuffEmeraldTitle") || "ANTİK ZÜMRÜT (❖) BAKİYESİ YETERSİZ!";
            if (descEl) {
                descEl.innerHTML = isVip
                    ? (bt(vipSkipsLeft > 0 ? "vipInsuffDesc" : "vipInsuffQuotaDoneDesc", {
                          item: itemTitle,
                          missing: missingAmount,
                          currency: "❖",
                          reward: "+15 ❖ & +25 ✪",
                          left: vipSkipsLeft,
                          max: maxQuota
                      }) || `<strong>${itemTitle}</strong> için <strong>${missingAmount} ❖</strong> eksik.<br>${vipSkipsLeft > 0 ? "👑 VIP ayrıcalığınla reklam izlemeden anında <strong>+15 ❖ + 25 ✪</strong> alabilirsin!" : "✅ Bugünkü VIP anında hediye hakkın doldu; bölümleri oynayarak kazanabilir veya yarın tekrar alabilirsin."}`)
                    : (t("insuffEmeraldDesc", { item: itemTitle, missing: missingAmount }) ||
                        `<strong>${itemTitle}</strong> özelliğini açmak için <strong>${missingAmount} ❖ Antik Zümrüt</strong> eksik.<br>Kısa bir ödüllü reklam izleyerek anında <strong>+15 ❖ Antik Zümrüt + 25 ✪ Coin</strong> hediye alabilir veya bölümleri geçerek kazanabilirsin!`);
            }
            applyInsufficientRewardBtn(
                "vipInsuffEmeraldBtn",
                "insuffEmeraldBtn",
                t("adRewardEmeraldTitle") || "🎁 Hediye Antik Zümrüt Paketi (+15 ❖ Zümrüt & +25 ✪ Coin)",
                t("adRewardEmeraldDesc") || "Reklam tamamlandığında anında +15 ❖ Antik Zümrüt ve +25 ✪ Coin hesabına eklenecek!",
                () => {
                    modal.classList.add("hidden");
                    this.addEmeralds(15, true);
                    this.addGoldCoins(25, true);
                    this.renderCustomizeItems();
                    this.renderCharacterItems();
                    this.updateMapUI();
                    if (this.player) this.updateHUD();
                }
            );
        } else if (currencyType === "crystal") {
            if (iconEl) iconEl.textContent = "◆";
            if (titleEl) titleEl.textContent = t("insuffCrystalTitle") || "MAVİ KRİSTAL (◆) BAKİYESİ YETERSİZ!";
            if (descEl) {
                descEl.innerHTML = isVip
                    ? (bt(vipSkipsLeft > 0 ? "vipInsuffDesc" : "vipInsuffQuotaDoneDesc", {
                          item: itemTitle,
                          missing: missingAmount,
                          currency: "◆",
                          reward: "+50 ◆ & +5 ❖",
                          left: vipSkipsLeft,
                          max: maxQuota
                      }) || `<strong>${itemTitle}</strong> için <strong>${missingAmount} ◆</strong> eksik.<br>${vipSkipsLeft > 0 ? "👑 VIP ayrıcalığınla reklam izlemeden anında <strong>+50 ◆ + 5 ❖</strong> alabilirsin!" : "✅ Bugünkü VIP anında hediye hakkın doldu; bölümleri oynayarak kazanabilir veya yarın tekrar alabilirsin."}`)
                    : (t("insuffCrystalDesc", { item: itemTitle, missing: missingAmount }) ||
                        `<strong>${itemTitle}</strong> güçlendirmesini açmak için <strong>${missingAmount} ◆ Kristal</strong> eksik.<br>Kısa bir ödüllü reklam izleyerek anında <strong>+50 ◆ Mavi Kristal + 5 ❖ Zümrüt</strong> hediye alabilir veya vazgeçebilirsin!`);
            }
            applyInsufficientRewardBtn(
                "vipInsuffCrystalBtn",
                "insuffCrystalBtn",
                t("adRewardCrystalTitle") || "🎁 Hediye Kristal Paketi (+50 ◆ Kristal & +5 ❖ Zümrüt)",
                t("adRewardCrystalDesc") || "Reklam tamamlandığında anında +50 ◆ Mavi Kristal ve +5 ❖ Antik Zümrüt hesabına eklenecek!",
                () => {
                    modal.classList.add("hidden");
                    this.addCrystals(50, true);
                    this.addEmeralds(5, true);
                    this.renderCustomizeItems();
                    const shopScreen = document.getElementById("screen-shop");
                    if (shopScreen && !shopScreen.classList.contains("hidden")) {
                        this.openShop();
                    }
                    this.updateMapUI();
                    if (this.player) this.updateHUD();
                }
            );
        } else {
            if (iconEl) iconEl.textContent = "🪙";
            if (titleEl) titleEl.textContent = t("insuffGoldTitle") || "ALTIN COİN (✪) BAKİYESİ YETERSİZ!";
            if (descEl) {
                descEl.innerHTML = isVip
                    ? (bt(vipSkipsLeft > 0 ? "vipInsuffDesc" : "vipInsuffQuotaDoneDesc", {
                          item: itemTitle,
                          missing: missingAmount,
                          currency: "✪",
                          reward: "+80 ✪ & +5 ❖",
                          left: vipSkipsLeft,
                          max: maxQuota
                      }) || `<strong>${itemTitle}</strong> için <strong>${missingAmount} ✪</strong> eksik.<br>${vipSkipsLeft > 0 ? "👑 VIP ayrıcalığınla reklam izlemeden anında <strong>+80 ✪ + 5 ❖</strong> alabilirsin!" : "✅ Bugünkü VIP anında hediye hakkın doldu; bölümleri oynayarak kazanabilir veya yarın tekrar alabilirsin."}`)
                    : (t("insuffGoldDesc", { item: itemTitle, missing: missingAmount }) ||
                        `<strong>${itemTitle}</strong> karakterini açmak için <strong>${missingAmount} ✪ Coin</strong> eksik.<br>İstersen kısa bir reklam izleyip anında <strong>+80 ✪ Altın Coin Hediye</strong> alabilir, istersen vazgeçebilirsin!`);
            }
            applyInsufficientRewardBtn(
                "vipInsuffGoldBtn",
                "insuffGoldBtn",
                t("adRewardGoldTitle") || "🪙 Hediye Karakter Coin Paketi (+80 ✪ Coin & +5 ❖ Zümrüt)",
                t("adRewardGoldDesc") || "Reklam tamamlandığında anında +80 ✪ Altın Coin ve +5 ❖ Antik Zümrüt cüzdanına eklenecek!",
                () => {
                    modal.classList.add("hidden");
                    this.addGoldCoins(80, true);
                    this.addEmeralds(5, true);
                    this.renderCharacterItems();
                    this.renderCustomizeItems();
                    this.updateMapUI();
                    if (this.player) this.updateHUD();
                }
            );
        }

        const insuffVipBtn = document.getElementById("btn-insuff-vip");
        if (insuffVipBtn) {
            const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
            insuffVipBtn.textContent = bt("btnInsuffVip") || "👑 VIP PASS • GÜNLÜK +250 ✪ / +20 ❖ / +40 ◆ + REKLAMSIZ";
            insuffVipBtn.classList.toggle("hidden", this.hasVipPass());
        }

        modal.classList.remove("hidden");
    }

    openCustomizeStudio() {
        this.syncMilestoneCustomizationUnlocks();
        this.previewDummy = new window.Player(0, 0, this.getPlayerUpgrades());
        this.previewDummy.vx = 2.5;
        this.previewDummy.onGround = true;
        this.previewDummy.forceCustOverlay = true;
        this.updateVipEntryButtonsUI();
        this.renderCustomizeItems(false, null);
        document.getElementById("screen-customize").classList.remove("hidden");
        this.syncStudioScrollHint("cust-items-container", "cust-scroll-hint");
        this.ensureActiveStudioTabVisible("#screen-customize .cust-tabs");
    }

    renderCustomizeItems(preserveScroll = false, focusMeta = null) {
        this.syncMilestoneCustomizationUnlocks();
        document.getElementById("cust-wallet-emeralds").textContent = `${this.walletEmeralds} ❖  |  ${this.walletCoins} ◆`;
        const container = document.getElementById("cust-items-container");
        const prevScroll = preserveScroll && container ? container.scrollTop : 0;
        container.innerHTML = "";
        if (!preserveScroll && container) container.scrollTop = 0;
        const maxClearedLevel = this.getHighestClearedGlobalLevel();
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

        const setCustPreviewStatus = (isEquippedState) => {
            const stEl = document.getElementById("cust-preview-status");
            if (!stEl) return;
            const bTxt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
            stEl.textContent = isEquippedState
                ? (bTxt("studioEquippedBadge") || "✓ AKTİF DONANIM")
                : (bTxt("studioPreviewBadge") || "👁️ CANLI ÖNİZLEME • SATIN ALINMADI");
            stEl.classList.toggle("is-equipped", Boolean(isEquippedState));
            stEl.classList.toggle("is-preview", !isEquippedState);
        };

        const updateCustomizeSummaryLabels = () => {
            const rawActiveHero = HERO_CHARACTERS_CATALOG.find((c) => c.id === (this.equippedHeroChar || "default")) || HERO_CHARACTERS_CATALOG[0];
            const activeHeroObj = window.getLocalizedHeroItem ? window.getLocalizedHeroItem(rawActiveHero, this.lang) : rawActiveHero;
            const getLocCust = (cat, val) => {
                if (!val || val === "none") return t("custSlotEmpty") || "Yok";
                const found = CUSTOMIZE_CATALOG.find((i) => i.category === cat && i.value === val);
                if (!found) return t("custSlotEmpty") || "Yok";
                return (window.getLocalizedCustomizeItem ? window.getLocalizedCustomizeItem(found, this.lang) : found).title || "";
            };
            const skinTitle = getLocCust("skin", this.equippedSkin);
            const helmetTitle = getLocCust("helmet", this.equippedHelmet);
            const gearTitle = getLocCust("backGear", this.equippedBackGear);
            const auraTitle = getLocCust("aura", this.equippedAura);
            const summaryEl = document.getElementById("preview-summary-text");
            if (summaryEl) {
                summaryEl.textContent = `${activeHeroObj.title} • ${skinTitle} • ${helmetTitle} • ${gearTitle} • ${auraTitle}`;
            }

            const upg = this.getPlayerUpgrades();
            const perkBadgeEl = document.getElementById("cust-preview-perk-badge");
            if (perkBadgeEl) {
                const glideSuffix = upg.hasGlide ? (t("custGlideSuffix") || " • 🪽 Süzülme") : "";
                perkBadgeEl.textContent = t("custTotalPower", {
                    hp: 3 + upg.extraHearts,
                    spd: Math.round(upg.speedBonus * 18),
                    score: upg.scoreMult,
                    glide: glideSuffix
                }) || `⚡ Toplam Güç: ${3 + upg.extraHearts}♥ Can • +%${Math.round(upg.speedBonus * 18)} Hız • x${upg.scoreMult} Skor${glideSuffix}`;
            }
            setCustPreviewStatus(true);
        };

        this._resetCustPreviewFn = () => {
            if (this.previewDummy) {
                this.previewDummy.heroCharId = this.equippedHeroChar || "default";
                this.previewDummy.skinId = this.equippedSkin;
                this.previewDummy.helmetId = this.equippedHelmet;
                this.previewDummy.backGearId = this.equippedBackGear;
                this.previewDummy.visorId = this.equippedVisor;
                this.previewDummy.auraId = this.equippedAura;
                this.previewDummy.capeColor = this.equippedCape;
                this.previewDummy.forceCustOverlay = true;
                this.previewDummy.previewFx = null;
                this.previewDummy.previewCustCategory = null;
            }
            container.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
            updateCustomizeSummaryLabels();
        };

        updateCustomizeSummaryLabels();

        if (this.activeCustTab === "upgrade") {
            const isVipActive = this.hasVipPass();
            const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
            SHOP_CATALOG.forEach((rawItem) => {
                const card = this.buildShopUpgradeCard(
                    rawItem,
                    isVipActive,
                    t,
                    bt,
                    "cust_vip_upgrade",
                    (meta) => this.renderCustomizeItems(true, meta)
                );
                const locUpg = window.getLocalizedShopItem ? window.getLocalizedShopItem(rawItem, this.lang) : rawItem;
                const upgActiveNow = this.isUpgradeActive(rawItem.id);
                const mk2OnNow = !rawItem.vipOnly && this.isVipMk2Active(rawItem.id);
                card._applyPreview = () => {
                    container.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
                    card.classList.add("previewing-card");
                    if (this.previewDummy) {
                        this.previewDummy.previewFx = rawItem.id;
                        this.previewDummy.previewCustCategory = null;
                    }
                    const summaryEl = document.getElementById("preview-summary-text");
                    if (summaryEl) summaryEl.textContent = `${locUpg.icon} ${locUpg.title}`;
                    const perkBadgeEl = document.getElementById("cust-preview-perk-badge");
                    if (perkBadgeEl) {
                        perkBadgeEl.textContent = mk2OnNow && (locUpg.vipMk2Desc || rawItem.vipMk2Desc)
                            ? (locUpg.vipMk2Desc || rawItem.vipMk2Desc)
                            : (locUpg.perkDesc || "⚡");
                    }
                    setCustPreviewStatus(upgActiveNow);
                };
                card.addEventListener("mouseenter", card._applyPreview);
                card.addEventListener("click", (e) => {
                    if (e.target && e.target.closest("button")) return;
                    card._applyPreview();
                });
                container.appendChild(card);
            });
            if (preserveScroll) container.scrollTop = prevScroll;
            this.syncStudioScrollHint("cust-items-container", "cust-scroll-hint");
            if (focusMeta && focusMeta.itemId && window.MarinextTV && typeof window.MarinextTV.setFocus === "function") {
                const roleSel = focusMeta.btnRole ? `[data-btn-role="${focusMeta.btnRole}"]` : "";
                const targetBtn = container.querySelector(`[data-upgrade-id="${focusMeta.itemId}"]${roleSel}`)
                    || container.querySelector(`[data-upgrade-id="${focusMeta.itemId}"]`);
                if (targetBtn && !targetBtn.disabled && (this.isAndroidTvMode() || document.getElementById("screen-customize")?.contains(window.MarinextTV.focusedEl))) {
                    window.MarinextTV.setFocus(targetBtn, false);
                }
            }
            return;
        }

        const items = CUSTOMIZE_CATALOG.filter((item) => item.category === this.activeCustTab);
        const isVipActive = this.hasVipPass();
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");

        items.forEach((rawItem) => {
            const item = window.getLocalizedCustomizeItem ? window.getLocalizedCustomizeItem(rawItem, this.lang) : rawItem;
            const milestoneLvl = this.getItemMilestoneUnlockLevel(item);
            const isVipItem = Boolean(rawItem.vipOnly);
            const isOwned = isVipItem ? isVipActive : (this.ownedItems.includes(item.id) || item.cost === 0);
            const isMilestoneLocked = Boolean(!isOwned && !isVipItem && milestoneLvl > 0 && maxClearedLevel < milestoneLvl && !this._devAct2Override);
            const reqWorld = Number(rawItem.reqWorld) || 1;
            const isWorldLocked = Boolean(!isOwned && !isVipItem && !isMilestoneLocked && reqWorld > 1 && !this.isWorldReachable(reqWorld));
            let isEquipped = false;
            if (item.category === "helmet") isEquipped = this.equippedHelmet === item.value;
            if (item.category === "backGear") isEquipped = this.equippedBackGear === item.value;
            if (item.category === "skin") isEquipped = this.equippedSkin === item.value;
            if (item.category === "visor") isEquipped = this.equippedVisor === item.value;
            if (item.category === "aura") isEquipped = this.equippedAura === item.value;
            if (item.category === "cape") isEquipped = this.equippedCape === item.value;

            const defSlotVal = this.getDefaultSlotValue(item.category);
            const canUnequip = Boolean(isEquipped && item.value !== defSlotVal);
            const canAfford = this.walletEmeralds >= item.cost;
            const rawPerk = this.getItemGameplayPerk(rawItem);
            const perkDesc = window.getLocalizedPerkDesc ? window.getLocalizedPerkDesc(rawItem, rawPerk, this.lang) : rawPerk.desc;

            const card = document.createElement("div");
            card.dataset.itemId = rawItem.id;
            card.className = `shop-card ${isOwned ? "owned" : ""} ${isEquipped ? "equipped" : ""} ${(isWorldLocked || isMilestoneLocked) ? "world-locked-card" : ""} ${isVipItem ? `vip-exclusive-card ${isVipActive ? "vip-ready" : "vip-locked"}` : ""}`.replace(/\s+/g, " ").trim();
            if (isEquipped) {
                card.style.borderColor = "#06d6a0";
                card.style.boxShadow = "0 0 16px rgba(6, 214, 160, 0.35)";
            }

            let btnLabel = canAfford
                ? (t("custUnlockBtn", { cost: item.cost }) || `AÇ (${item.cost} ❖ Zümrüt)`)
                : (t("custGetEmeraldBtn", { cost: item.cost }) || `🎬 ZÜMRÜT AL / AÇ (${item.cost} ❖)`);
            let btnClass = "shop-buy-btn emerald-buy";
            let disabled = false;

            if (isEquipped && canUnequip) {
                btnLabel = t("custUnequipBtn") || "✕ Çıkar";
                btnClass = "shop-buy-btn equipped unequip-btn";
                disabled = false;
            } else if (isEquipped) {
                btnLabel = t("custEquippedBtn") || "✓ KUŞANILDI (AKTİF)";
                btnClass = "shop-buy-btn equipped";
                disabled = true;
            } else if (isVipItem && !isVipActive) {
                btnLabel = bt("btnUnlockWithVip") || "👑 VIP PASS İLE AÇ";
                btnClass = "shop-buy-btn vip-unlock-btn";
            } else if (isMilestoneLocked) {
                btnLabel = t("milestoneLockedBtn", { lvl: milestoneLvl }) || `🔒 🏆 Bölüm ${milestoneLvl} Hediyesi`;
                btnClass = "shop-buy-btn world-lock-btn";
            } else if (isWorldLocked) {
                btnLabel = t("worldLockedBtn", { w: reqWorld }) || `🔒 Dünya ${reqWorld} Gerekli`;
                btnClass = "shop-buy-btn world-lock-btn";
            } else if (isOwned) {
                btnLabel = t("custEquipBtn") || "KUŞAN & AKTİF ET";
            }

            let milestoneHtml = "";
            if (milestoneLvl > 0) {
                if (maxClearedLevel >= milestoneLvl) {
                    const mTxt = t("custMilestoneUnlocked", { lvl: milestoneLvl }) || `🏆 Bölüm ${milestoneLvl} Başarı Hediyesi (Açıldı ✓)`;
                    milestoneHtml = `<div style="font-size:10px;font-weight:800;color:#6ee7b7;margin-top:2px;">${mTxt}</div>`;
                } else {
                    const mTxt = t("custMilestoneLocked", { lvl: milestoneLvl, cost: item.cost }) || `🏆 Bölüm ${milestoneLvl} Hediyesi veya ${item.cost} ❖ Zümrüt`;
                    milestoneHtml = `<div style="font-size:10px;font-weight:800;color:#ffd166;margin-top:2px;">${mTxt}</div>`;
                }
            }
            const worldReqHtml = (!isOwned && !isVipItem && reqWorld > 1)
                ? `<span class="world-req-badge">${t("worldLockedBadge", { w: reqWorld }) || `🌍 Dünya ${reqWorld}+`}</span>`
                : "";

            const badgeClass = isEquipped
                ? "equipped"
                : (isVipItem ? (isVipActive ? "vip-included" : "vip-exclusive") : (isOwned ? "owned" : "locked"));
            const badgeTxt = isEquipped
                ? (t("custEquippedBadge") || "👑 KUŞANILDI")
                : (isVipItem
                    ? (isVipActive ? (bt("vipBadgeIncluded") || "👑 VIP DAHİL (ÜCRETSİZ)") : (bt("vipBadgeExclusive") || "👑 VIP ÖZEL"))
                    : (isOwned ? (t("custOwnedBadge") || "✓ AÇIK / SAHİPSİN") : `${item.cost} ❖`));

            card.innerHTML = `
                <div>
                    <div class="shop-card-top">
                        <span class="shop-icon">${item.icon}</span>
                        <div>
                            <h4>${item.title}</h4>
                            <span class="char-status-badge ${badgeClass}">
                                ${badgeTxt}
                            </span>
                            ${worldReqHtml}
                            ${milestoneHtml}
                        </div>
                    </div>
                    <div class="item-perk-pill">${perkDesc}</div>
                    <p>${item.desc}</p>
                </div>
                <button class="${btnClass}" ${disabled ? "disabled" : ""}>${btnLabel}</button>
            `;

            const applyPreviewItem = (targetItem, targetLocItem, cardEquipped) => {
                if (!this.previewDummy) return;
                container.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
                card.classList.add("previewing-card");
                this.previewDummy.heroCharId = this.equippedHeroChar || "default";
                this.previewDummy.skinId = targetItem.category === "skin" ? targetItem.value : this.equippedSkin;
                this.previewDummy.helmetId = targetItem.category === "helmet" ? targetItem.value : this.equippedHelmet;
                this.previewDummy.backGearId = targetItem.category === "backGear" ? targetItem.value : this.equippedBackGear;
                this.previewDummy.visorId = targetItem.category === "visor" ? targetItem.value : this.equippedVisor;
                this.previewDummy.auraId = targetItem.category === "aura" ? targetItem.value : this.equippedAura;
                this.previewDummy.capeColor = targetItem.category === "cape" ? targetItem.value : this.equippedCape;
                this.previewDummy.forceCustOverlay = true;
                this.previewDummy.previewFx = null;
                this.previewDummy.previewCustCategory = targetItem.category;
                const summaryEl = document.getElementById("preview-summary-text");
                if (summaryEl && targetLocItem) {
                    summaryEl.textContent = `${targetLocItem.icon || ""} ${targetLocItem.title}`;
                }
                const perkEl = document.getElementById("cust-preview-perk-badge");
                if (perkEl) {
                    const p = this.getItemGameplayPerk(targetItem);
                    perkEl.textContent = window.getLocalizedPerkDesc ? window.getLocalizedPerkDesc(targetItem, p, this.lang) : p.desc;
                }
                setCustPreviewStatus(Boolean(cardEquipped));
            };

            card._applyPreview = () => applyPreviewItem(rawItem, item, isEquipped);
            card.addEventListener("mouseenter", card._applyPreview);
            card.addEventListener("click", (e) => {
                if (e.target && e.target.closest("button")) return;
                card._applyPreview();
            });

            const btn = card.querySelector("button");
            btn.addEventListener("click", () => {
                if (isEquipped && canUnequip) {
                    if (item.category === "helmet") this.equippedHelmet = defSlotVal;
                    if (item.category === "backGear") this.equippedBackGear = defSlotVal;
                    if (item.category === "skin") this.equippedSkin = defSlotVal;
                    if (item.category === "visor") this.equippedVisor = defSlotVal;
                    if (item.category === "aura") this.equippedAura = defSlotVal;
                    if (item.category === "cape") this.equippedCape = defSlotVal;
                    window.sfx.coin();
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("item_unequipped", {
                            item_id: item.id,
                            category: item.category || "customize"
                        });
                    }
                    if (this.previewDummy) {
                        this.previewDummy.skinId = this.equippedSkin;
                        this.previewDummy.helmetId = this.equippedHelmet;
                        this.previewDummy.backGearId = this.equippedBackGear;
                        this.previewDummy.visorId = this.equippedVisor;
                        this.previewDummy.auraId = this.equippedAura;
                        this.previewDummy.capeColor = this.equippedCape;
                        this.previewDummy.previewCustCategory = null;
                    }
                    this.saveProgress();
                    this.renderCustomizeItems(true, { itemId: rawItem.id });
                    return;
                }

                applyPreviewItem(rawItem, item, isEquipped);
                if (isVipItem && !isVipActive) {
                    this.openVipStore("customize_vip_item");
                    return;
                }
                if (isMilestoneLocked) {
                    this.showQuickToast(t("toastMilestoneLocked", { lvl: milestoneLvl }) || `🏆 Bu özel hediye Bölüm ${milestoneLvl} tamamlandığında ücretsiz açılır!`, "#ffd166", 3400);
                    return;
                }
                if (isWorldLocked) {
                    this.showQuickToast(t("worldLockedToast", { w: reqWorld }) || `🔒 Bu ekipmanı açmak için Dünya ${reqWorld}'e ulaşmalısın!`, "#ffd166", 3200);
                    return;
                }
                if (!isOwned) {
                    if (this.walletEmeralds < item.cost) {
                        this.openInsufficientBalanceModal("emerald", item.cost - this.walletEmeralds, item.title);
                        return;
                    }
                    this.walletEmeralds -= item.cost;
                    this.ownedItems.push(item.id);
                    window.sfx.emerald();
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("customize_purchased", {
                            item_id: item.id,
                            category: item.category || "customize",
                            cost: Number(item.cost) || 0
                        });
                    }
                } else {
                    window.sfx.coin();
                }

                if (item.category === "helmet") this.equippedHelmet = item.value;
                if (item.category === "backGear") this.equippedBackGear = item.value;
                if (item.category === "skin") this.equippedSkin = item.value;
                if (item.category === "visor") this.equippedVisor = item.value;
                if (item.category === "aura") this.equippedAura = item.value;
                if (item.category === "cape") this.equippedCape = item.value;

                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("customize_equipped", {
                        item_id: item.id,
                        category: item.category || "customize"
                    });
                }

                if (this.previewDummy) {
                    this.previewDummy.heroCharId = this.equippedHeroChar || "default";
                    this.previewDummy.skinId = this.equippedSkin;
                    this.previewDummy.helmetId = this.equippedHelmet;
                    this.previewDummy.backGearId = this.equippedBackGear;
                    this.previewDummy.visorId = this.equippedVisor;
                    this.previewDummy.auraId = this.equippedAura;
                    this.previewDummy.capeColor = this.equippedCape;
                    this.previewDummy.forceCustOverlay = true;
                    this.previewDummy.previewCustCategory = item.category;
                }

                this.saveProgress();
                this.renderCustomizeItems(true, { itemId: rawItem.id });
            });

            container.appendChild(card);
        });

        updateCustomizeSummaryLabels();
        if (preserveScroll) container.scrollTop = prevScroll;
        this.syncStudioScrollHint("cust-items-container", "cust-scroll-hint");
        if (focusMeta && focusMeta.itemId && window.MarinextTV && typeof window.MarinextTV.setFocus === "function") {
            const targetBtn = container.querySelector(`[data-item-id="${focusMeta.itemId}"] button`);
            if (targetBtn && !targetBtn.disabled && (this.isAndroidTvMode() || document.getElementById("screen-customize")?.contains(window.MarinextTV.focusedEl))) {
                window.MarinextTV.setFocus(targetBtn, false);
            }
        }
    }

    drawCustomizePreview() {
        const modal = document.getElementById("screen-customize");
        if (!this.previewCtx || modal.classList.contains("hidden") || !this.previewDummy) return;

        const ctx = this.previewCtx;
        const w = this.previewCanvas.width;
        const h = this.previewCanvas.height;

        ctx.clearRect(0, 0, w, h);

        // Glowing Hologram Pedestal
        ctx.save();
        ctx.strokeStyle = "#06d6a0";
        ctx.shadowColor = "#06d6a0";
        ctx.shadowBlur = 16;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w / 2, h - 38, 56, 12, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(6, 214, 160, 0.15)";
        ctx.beginPath();
        ctx.ellipse(w / 2, h - 38, 46, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Animate & Draw Scaled-Up Character cleanly fitted inside the preview frame
        this.previewDummy.animTime += 0.14;
        ctx.save();
        ctx.translate(w / 2, h - 46);
        ctx.scale(1.85, 1.85);
        this.previewDummy.x = -this.previewDummy.w / 2;
        this.previewDummy.y = -this.previewDummy.h;
        this.previewDummy.draw(ctx);
        ctx.restore();
    }

    setupStudioScrollHints() {
        if (this._studioScrollHintsBound) return;
        this._studioScrollHintsBound = true;
        const pairs = [
            ["char-items-container", "char-scroll-hint"],
            ["cust-items-container", "cust-scroll-hint"],
            ["shop-items-container", "shop-scroll-hint"]
        ];
        pairs.forEach(([gridId, hintId]) => {
            const grid = document.getElementById(gridId);
            const hint = document.getElementById(hintId);
            if (grid) {
                grid.addEventListener("scroll", () => this.syncStudioScrollHint(gridId, hintId), { passive: true });
            }
            if (hint && grid) {
                hint.addEventListener("click", () => {
                    const step = Math.max(150, Math.round(grid.clientHeight * 0.65));
                    grid.scrollBy({ top: step, behavior: "smooth" });
                });
            }
        });
        window.addEventListener("resize", () => {
            pairs.forEach(([gridId, hintId]) => this.syncStudioScrollHint(gridId, hintId));
        }, { passive: true });
    }

    syncStudioScrollHint(gridId, hintId) {
        const grid = document.getElementById(gridId);
        const hint = document.getElementById(hintId);
        if (!grid || !hint) return;
        const btHint = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
        const hintLabel = btHint("scrollMoreHint") || "⬇ Daha fazla seçenek için aşağı kaydır";
        if (hint.textContent !== hintLabel) {
            hint.textContent = hintLabel;
        }
        window.requestAnimationFrame(() => {
            const remaining = grid.scrollHeight - grid.scrollTop - grid.clientHeight;
            const cards = grid.querySelectorAll(".shop-card, .cust-card, .char-card");
            const lastCard = cards.length > 0 ? cards[cards.length - 1] : null;
            const gridRect = grid.getBoundingClientRect();
            const lastRect = lastCard ? lastCard.getBoundingClientRect() : null;
            const lastCardVisible = Boolean(lastRect && gridRect.height > 0 && lastRect.bottom <= gridRect.bottom + 14);
            const hasMore = grid.clientHeight > 0 && remaining > 44 && !lastCardVisible;
            hint.classList.toggle("hidden", !hasMore);
            const wrap = grid.closest(".scroll-grid-wrap");
            if (wrap) wrap.classList.toggle("has-more", hasMore);
        });
    }

    syncAllStudioScrollHints() {
        this.syncStudioScrollHint("char-items-container", "char-scroll-hint");
        this.syncStudioScrollHint("cust-items-container", "cust-scroll-hint");
        this.syncStudioScrollHint("shop-items-container", "shop-scroll-hint");
    }

    ensureActiveStudioTabVisible(containerSelector) {
        try {
            const sel = containerSelector || "#screen-customize:not(.hidden) .cust-tabs, #screen-characters:not(.hidden) .char-filter-tabs";
            const bar = document.querySelector(sel);
            if (!bar) return;
            const activeTab = bar.querySelector(".cust-tab.active, .char-filter-tab.active");
            if (!activeTab) return;
            const centerNow = () => {
                if (bar.scrollWidth > bar.clientWidth + 2) {
                    const barRect = bar.getBoundingClientRect();
                    const tabRect = activeTab.getBoundingClientRect();
                    const delta = (tabRect.left + tabRect.width / 2) - (barRect.left + barRect.width / 2);
                    const maxScroll = Math.max(0, bar.scrollWidth - bar.clientWidth);
                    bar.scrollLeft = Math.max(0, Math.min(maxScroll, Math.round(bar.scrollLeft + delta)));
                } else if (typeof activeTab.scrollIntoView === "function") {
                    activeTab.scrollIntoView({ behavior: "auto", block: "nearest", inline: "center" });
                }
            };
            centerNow();
            requestAnimationFrame(centerNow);
        } catch (e) {}
    }

    resetStudioPreview(screenId) {
        if (screenId === "screen-customize" && typeof this._resetCustPreviewFn === "function") {
            this._resetCustPreviewFn();
        } else if (screenId === "screen-character" && typeof this._resetCharPreviewFn === "function") {
            this._resetCharPreviewFn();
        } else if (screenId === "screen-shop") {
            const sGrid = document.getElementById("shop-items-container");
            if (sGrid) sGrid.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
            const barTxt = document.getElementById("shop-preview-text");
            if (barTxt) {
                const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
                barTxt.textContent = bt("studioTapPreviewTip") || "👁️ Satın almadan denemek için bir karta dokun";
            }
        }
    }

    openCharacterStudio() {
        this.syncMilestoneCustomizationUnlocks();
        this.charPreviewDummy = new window.Player(0, 0, this.getPlayerUpgrades());
        this.charPreviewDummy.vx = 2.2;
        this.charPreviewDummy.onGround = true;
        this.updateVipEntryButtonsUI();
        this.renderCharacterItems();
        const modal = document.getElementById("screen-character");
        if (modal) modal.classList.remove("hidden");
        this.syncStudioScrollHint("char-items-container", "char-scroll-hint");
        this.ensureActiveStudioTabVisible("#char-filter-tabs");
    }

    renderCharacterItems(preserveScroll = false, focusMeta = null) {
        this.syncMilestoneCustomizationUnlocks();
        const walletEl = document.getElementById("char-wallet-goldcoins");
        if (walletEl) walletEl.textContent = this.walletGoldCoins || 0;
        const container = document.getElementById("char-items-container");
        if (!container) return;
        const prevScroll = preserveScroll ? container.scrollTop : 0;
        container.innerHTML = "";
        if (!preserveScroll) container.scrollTop = 0;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

        const ownedSet = new Set(["default", ...(this.ownedCharacters || [])]);
        const isVipActive = this.hasVipPass();
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const isCharAvailable = (c) => {
            if (c.vipOnly) return isVipActive;
            if (c.vipEarlyAccess && isVipActive) return true;
            return ownedSet.has(c.id) || c.cost === 0;
        };
        const totalCount = HERO_CHARACTERS_CATALOG.length;
        const ownedCount = HERO_CHARACTERS_CATALOG.filter((c) => isCharAvailable(c)).length;
        const lockedCount = totalCount - ownedCount;
        const vipCount = HERO_CHARACTERS_CATALOG.filter((c) => Boolean(c.vipOnly || c.vipEarlyAccess)).length;

        // Update Filter Tab Counts
        document.querySelectorAll("#char-filter-tabs .char-filter-tab").forEach((tabBtn) => {
            const f = tabBtn.getAttribute("data-char-filter");
            if (f === "all") tabBtn.textContent = t("charFilterAll", { count: totalCount }) || `🌟 Tüm Karakterler (${totalCount})`;
            else if (f === "owned") tabBtn.textContent = t("charFilterOwned", { count: ownedCount }) || `✅ Satın Alınanlar (${ownedCount})`;
            else if (f === "vip") tabBtn.textContent = bt("charTabVip", { count: vipCount }) || `👑 VIP (${vipCount})`;
            else if (f === "locked") tabBtn.textContent = t("charFilterLocked", { count: lockedCount }) || `🔒 Satın Alınabilir (${lockedCount})`;
        });

        const filterMode = this.activeCharFilter || "all";
        const filteredList = HERO_CHARACTERS_CATALOG.filter((item) => {
            const avail = isCharAvailable(item);
            if (filterMode === "owned") return avail;
            if (filterMode === "vip") return Boolean(item.vipOnly || item.vipEarlyAccess);
            if (filterMode === "locked") return !avail;
            return true;
        });

        if (filteredList.length === 0) {
            const emptyBox = document.createElement("div");
            emptyBox.style.cssText = "grid-column: 1 / -1; padding: 24px; text-align: center; color: #94a3b8; font-weight: 700; border: 1px dashed rgba(255,209,102,0.3); border-radius: 12px;";
            emptyBox.textContent = filterMode === "locked"
                ? (t("charEmptyLocked") || "🎉 Tebrikler! Oyundaki tüm karakterlerin tamamını satın aldın!")
                : (t("charEmptyFilter") || "Henüz bu filtrede karakter bulunmuyor.");
            container.appendChild(emptyBox);
        }

        const maxClearedAllChars = this.getHighestClearedGlobalLevel();
        filteredList.forEach((rawItem) => {
            const item = window.getLocalizedHeroItem ? window.getLocalizedHeroItem(rawItem, this.lang) : rawItem;
            const milestoneHeroLvl = this.getItemMilestoneUnlockLevel(rawItem);
            const isVipOnlyHero = Boolean(rawItem.vipOnly);
            const isEarlyActive = Boolean(rawItem.vipEarlyAccess && isVipActive && !ownedSet.has(rawItem.id));
            const isOwned = isVipOnlyHero ? isVipActive : (isEarlyActive || ownedSet.has(item.id) || item.cost === 0);
            const isEquipped = (this.equippedHeroChar || "default") === item.id;
            const isMilestoneHeroLocked = Boolean(!isOwned && !isVipOnlyHero && !isEarlyActive && milestoneHeroLvl > 0 && maxClearedAllChars < milestoneHeroLvl && !this._devAct2Override);
            const reqWorld = Number(rawItem.reqWorld) || 1;
            const isWorldLocked = Boolean(!isOwned && !isVipOnlyHero && !isEarlyActive && !isMilestoneHeroLocked && reqWorld > 1 && !this.isWorldReachable(reqWorld));
            const canAfford = (this.walletGoldCoins || 0) >= item.cost;

            const card = document.createElement("div");
            card.dataset.heroId = rawItem.id;
            card.className = `shop-card ${isOwned ? "owned" : ""} ${(isWorldLocked || isMilestoneHeroLocked) ? "world-locked-card" : ""} ${isVipOnlyHero ? `vip-exclusive-card ${isVipActive ? "vip-ready" : "vip-locked"}` : ""}`.replace(/\s+/g, " ").trim();
            if (isEquipped) {
                card.style.borderColor = "#ffd166";
                card.style.boxShadow = "0 0 18px rgba(255, 209, 102, 0.35)";
            }

            let btnLabel = canAfford
                ? (t("charBuyBtn", { cost: item.cost }) || `🪙 SATIN AL (${item.cost} ✪ Coin)`)
                : (t("charGetCoinBtn", { cost: item.cost }) || `🎬 COİN AL / AÇ (${item.cost} ✪ Coin)`);
            let btnClass = "shop-buy-btn";
            let disabled = false;

            if (isEquipped && item.id !== "default") {
                btnLabel = t("charUnequipBtn") || "✕ Karakteri Çıkar (Varsayılan)";
                btnClass = "shop-buy-btn equipped unequip-btn";
                disabled = false;
            } else if (isEquipped) {
                btnLabel = t("charDefaultActiveBtn") || "✓ VARSAYILAN ŞÖVALYE";
                btnClass = "shop-buy-btn equipped";
                disabled = true;
            } else if (isVipOnlyHero && !isVipActive) {
                btnLabel = bt("btnUnlockWithVip") || "👑 VIP PASS İLE AÇ";
                btnClass = "shop-buy-btn vip-unlock-btn";
            } else if (isMilestoneHeroLocked) {
                btnLabel = t("milestoneLockedBtn", { lvl: milestoneHeroLvl }) || `🔒 🏆 Bölüm ${milestoneHeroLvl} Hediyesi`;
                btnClass = "shop-buy-btn world-lock-btn";
            } else if (isWorldLocked) {
                btnLabel = t("worldLockedBtn", { w: reqWorld }) || `🔒 Dünya ${reqWorld} Gerekli`;
                btnClass = "shop-buy-btn world-lock-btn";
            } else if (isOwned) {
                btnLabel = t("charEquipBtn") || "✓ KARAKTERİ SEÇ VE GİYDİR";
            }

            let statusBadgeClass = isOwned ? "owned" : "locked";
            let statusBadgeText = isOwned ? (t("charOwnedBadge") || "✓ SATIN ALINDI") : `🔒 ${item.cost} ✪`;
            if (isEquipped) {
                statusBadgeClass = "equipped";
                statusBadgeText = t("charEquippedBadge") || "👑 AKTİF KARAKTER";
            } else if (isVipOnlyHero) {
                statusBadgeClass = isVipActive ? "vip-included" : "vip-exclusive";
                statusBadgeText = isVipActive
                    ? (bt("vipBadgeIncluded") || "👑 VIP DAHİL (ÜCRETSİZ)")
                    : (bt("vipBadgeExclusive") || "👑 VIP ÖZEL");
            } else if (isEarlyActive) {
                statusBadgeClass = "vip-included";
                statusBadgeText = bt("vipBadgeEarlyActive") || "👑 VIP ERKEN ERİŞİM (0 ✪)";
            }

            const worldReqHtml = (!isOwned && !isVipOnlyHero && !isEarlyActive && reqWorld > 1)
                ? `<span class="world-req-badge">${t("worldLockedBadge", { w: reqWorld }) || `🌍 Dünya ${reqWorld}+`}</span>`
                : "";
            const milestoneHeroHtml = milestoneHeroLvl > 0
                ? `<div style="font-size:10px;font-weight:800;color:${(ownedSet.has(rawItem.id) || maxClearedAllChars >= milestoneHeroLvl) ? "#6ee7b7" : "#ffd166"};margin-top:2px;">${(ownedSet.has(rawItem.id) || maxClearedAllChars >= milestoneHeroLvl) ? (t("custMilestoneUnlocked", { lvl: milestoneHeroLvl }) || `🏆 Bölüm ${milestoneHeroLvl} Hediyesi (Açıldı ✓)`) : (t("custMilestoneLocked", { lvl: milestoneHeroLvl, cost: item.cost }) || `🏆 Bölüm ${milestoneHeroLvl} Hediyesi veya ${item.cost} ✪`)}</div>`
                : "";
            const earlyHintHtml = (rawItem.vipEarlyAccess && !isOwned && !isVipActive)
                ? `<div class="vip-early-hint">${bt("vipEarlyHint") || "👑 VIP Pass ile 0 ✪ anında dene"}</div>`
                : "";

            card.innerHTML = `
                <div>
                    <div class="shop-card-top">
                        <span class="shop-icon">${item.icon}</span>
                        <div>
                            <h4 style="color:#ffd166;">${item.title}</h4>
                            <span class="char-status-badge ${statusBadgeClass}">${statusBadgeText}</span>
                            ${worldReqHtml}
                            ${milestoneHeroHtml}
                        </div>
                    </div>
                    <div class="item-perk-pill">${item.perkDesc || "⚡"}</div>
                    ${earlyHintHtml}
                    <p style="color:#ff9ebb; font-weight:700; font-size:11.5px; margin-bottom:4px;">👤 ${item.faceDesc}</p>
                    <p>${item.desc}</p>
                </div>
                <button class="${btnClass}" ${disabled ? "disabled" : ""}>${btnLabel}</button>
            `;

            const hintEl = card.querySelector(".vip-early-hint");
            if (hintEl) {
                hintEl.addEventListener("click", (e) => {
                    e.stopPropagation();
                    this.openVipStore("char_early_hint");
                });
            }

            const setCharStatusBadge = (isCurrEquipped) => {
                const stEl = document.getElementById("char-preview-status");
                if (!stEl) return;
                stEl.textContent = isCurrEquipped
                    ? (bt("studioEquippedBadge") || "✓ AKTİF DONANIM")
                    : (bt("studioPreviewBadge") || "👁️ CANLI ÖNİZLEME • SATIN ALINMADI");
                stEl.classList.toggle("is-equipped", Boolean(isCurrEquipped));
                stEl.classList.toggle("is-preview", !isCurrEquipped);
            };

            const updatePreviewForChar = (targetRawChar, isCardEq) => {
                const targetChar = window.getLocalizedHeroItem ? window.getLocalizedHeroItem(targetRawChar, this.lang) : targetRawChar;
                if (this.charPreviewDummy) {
                    this.charPreviewDummy.heroCharId = targetChar.id;
                }
                const sumEl = document.getElementById("char-preview-summary");
                if (sumEl) {
                    sumEl.textContent = `${targetChar.title} • ${targetChar.faceDesc}`;
                }
                const perkEl = document.getElementById("char-preview-perk-badge");
                if (perkEl) {
                    perkEl.textContent = targetChar.perkDesc || "⚡";
                }
                const eqNow = isCardEq !== undefined ? Boolean(isCardEq) : ((this.equippedHeroChar || "default") === targetChar.id);
                setCharStatusBadge(eqNow);
            };

            card._applyPreview = () => {
                container.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
                card.classList.add("previewing-card");
                updatePreviewForChar(rawItem, isEquipped);
            };

            const btn = card.querySelector("button");
            btn.addEventListener("click", () => {
                if (isEquipped && item.id !== "default") {
                    this.equippedHeroChar = "default";
                    window.sfx.coin();
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("item_unequipped", { item_id: item.id, category: "hero" });
                    }
                    this.syncAnalyticsUserProperties();
                    if (this.charPreviewDummy) this.charPreviewDummy.heroCharId = "default";
                    if (this.previewDummy) this.previewDummy.heroCharId = "default";
                    if (this.player) this.player.heroCharId = "default";
                    this.saveProgress();
                    this.renderCharacterItems(true, { heroId: rawItem.id });
                    this.updateMapUI();
                    return;
                }
                updatePreviewForChar(rawItem, isEquipped);
                if (isVipOnlyHero && !isVipActive) {
                    this.openVipStore("char_vip_hero");
                    return;
                }
                if (isMilestoneHeroLocked) {
                    this.showQuickToast(t("toastMilestoneLocked", { lvl: milestoneHeroLvl }) || `🏆 Bu özel hediye Bölüm ${milestoneHeroLvl} tamamlandığında ücretsiz açılır!`, "#ffd166", 3400);
                    return;
                }
                if (isWorldLocked) {
                    this.showQuickToast(t("worldLockedToast", { w: reqWorld }) || `🔒 Bu kahramanı açmak için Dünya ${reqWorld}'e ulaşmalısın!`, "#ffd166", 3200);
                    return;
                }
                if (!isOwned) {
                    if ((this.walletGoldCoins || 0) < item.cost) {
                        this.openInsufficientBalanceModal("gold", item.cost - (this.walletGoldCoins || 0), item.title);
                        return;
                    }
                    this.walletGoldCoins -= item.cost;
                    if (!this.ownedCharacters) this.ownedCharacters = ["default"];
                    if (!this.ownedCharacters.includes(item.id)) {
                        this.ownedCharacters.push(item.id);
                    }
                    window.sfx.buy();
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("hero_unlocked", {
                            hero_id: item.id,
                            cost: Number(item.cost) || 0
                        });
                    }
                } else {
                    window.sfx.coin();
                }

                this.equippedHeroChar = item.id;
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("hero_selected", {
                        hero_id: item.id
                    });
                }
                this.syncAnalyticsUserProperties();
                if (this.charPreviewDummy) {
                    this.charPreviewDummy.heroCharId = item.id;
                }
                if (this.previewDummy) {
                    this.previewDummy.heroCharId = item.id;
                }
                if (this.player) {
                    this.player.heroCharId = item.id;
                }

                this.saveProgress();
                this.renderCharacterItems(true, { heroId: rawItem.id });
                this.updateMapUI();
            });

            // Hovering or tapping card body previews hero & stats live before purchase!
            card.addEventListener("mouseenter", card._applyPreview);
            card.addEventListener("click", (e) => {
                if (e.target && (e.target.closest("button") || e.target.closest(".vip-early-hint"))) return;
                card._applyPreview();
            });

            container.appendChild(card);
        });

        this._resetCharPreviewFn = () => {
            container.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
            const rawActiveItem = HERO_CHARACTERS_CATALOG.find((c) => c.id === (this.equippedHeroChar || "default")) || HERO_CHARACTERS_CATALOG[0];
            const activeItem = window.getLocalizedHeroItem ? window.getLocalizedHeroItem(rawActiveItem, this.lang) : rawActiveItem;
            if (this.charPreviewDummy) this.charPreviewDummy.heroCharId = activeItem.id;
            const sumEl = document.getElementById("char-preview-summary");
            if (sumEl) sumEl.textContent = `${activeItem.title} • ${activeItem.faceDesc}`;
            const perkEl = document.getElementById("char-preview-perk-badge");
            if (perkEl) perkEl.textContent = activeItem.perkDesc || "⚡";
            const stEl = document.getElementById("char-preview-status");
            if (stEl) {
                stEl.textContent = bt("studioEquippedBadge") || "✓ AKTİF DONANIM";
                stEl.classList.add("is-equipped");
                stEl.classList.remove("is-preview");
            }
        };
        this._resetCharPreviewFn();
        if (preserveScroll) container.scrollTop = prevScroll;
        this.syncStudioScrollHint("char-items-container", "char-scroll-hint");
        if (focusMeta && focusMeta.heroId && window.MarinextTV && typeof window.MarinextTV.setFocus === "function") {
            const targetBtn = container.querySelector(`[data-hero-id="${focusMeta.heroId}"] button`);
            if (targetBtn && !targetBtn.disabled && (this.isAndroidTvMode() || document.getElementById("screen-character")?.contains(window.MarinextTV.focusedEl))) {
                window.MarinextTV.setFocus(targetBtn, false);
            }
        }
    }

    drawCharacterPreview() {
        const modal = document.getElementById("screen-character");
        if (!this.charPreviewCtx || !modal || modal.classList.contains("hidden") || !this.charPreviewDummy) return;

        const ctx = this.charPreviewCtx;
        const w = this.charPreviewCanvas.width;
        const h = this.charPreviewCanvas.height;

        ctx.clearRect(0, 0, w, h);

        // Golden Imperial Pedestal
        ctx.save();
        ctx.strokeStyle = "#ffd166";
        ctx.shadowColor = "#ffd166";
        ctx.shadowBlur = 16;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w / 2, h - 34, 62, 13, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(255, 209, 102, 0.16)";
        ctx.beginPath();
        ctx.ellipse(w / 2, h - 34, 50, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Zoomed-In Character & Face Preview (2.25x scale so facial hair, monocle, pearl earring, and headgear are super clear)
        this.charPreviewDummy.animTime += 0.11;
        ctx.save();
        ctx.translate(w / 2, h - 40);
        ctx.scale(2.25, 2.25);
        this.charPreviewDummy.x = -this.charPreviewDummy.w / 2;
        this.charPreviewDummy.y = -this.charPreviewDummy.h;
        this.charPreviewDummy.draw(ctx);
        ctx.restore();
    }

    buildShopUpgradeCard(rawItem, isVipActive, t, bt, vipSource, onRefresh) {
        const item = window.getLocalizedShopItem ? window.getLocalizedShopItem(rawItem, this.lang) : rawItem;
        const isVipModule = Boolean(rawItem.vipOnly);
        const isOwned = isVipModule ? isVipActive : this.ownedItems.includes(item.id);
        const isActive = this.isUpgradeActive(item.id);
        const isMk2On = !isVipModule && this.isVipMk2Active(item.id);
        const reqWorld = Number(rawItem.reqWorld) || 1;
        const isWorldLocked = Boolean(!isOwned && !isVipModule && reqWorld > 1 && !this.isWorldReachable(reqWorld));
        const canAfford = this.walletCoins >= item.cost;

        const card = document.createElement("div");
        card.dataset.upgradeId = item.id;
        card.className = `shop-card ${isOwned ? "owned" : ""} ${isActive ? "equipped" : ""} ${isWorldLocked ? "world-locked-card" : ""} ${isVipModule ? `vip-exclusive-card ${isVipActive ? "vip-ready" : "vip-locked"}` : ""}`.replace(/\s+/g, " ").trim();
        if (isActive) {
            card.style.borderColor = "#06d6a0";
            card.style.boxShadow = "0 0 14px rgba(6, 214, 160, 0.28)";
        }

        let btnLabel = canAfford
            ? (t("shopBuyBtn", { cost: item.cost }) || `SATIN AL (${item.cost} ◆)`)
            : (t("shopGetCrystalBtn", { cost: item.cost }) || `🎬 KRİSTAL AL / AÇ (${item.cost} ◆)`);
        let btnClass = "shop-buy-btn";

        if (isVipModule && !isVipActive) {
            btnLabel = bt("btnUnlockWithVip") || "👑 VIP PASS İLE AÇ";
            btnClass = "shop-buy-btn vip-unlock-btn";
        } else if (isWorldLocked) {
            btnLabel = t("worldLockedBtn", { w: reqWorld }) || `🔒 Dünya ${reqWorld} Gerekli`;
            btnClass = "shop-buy-btn world-lock-btn";
        } else if ((isVipModule && isVipActive) || (!isVipModule && isOwned)) {
            if (isActive) {
                btnLabel = bt("shopDeactivateBtn") || "✓ AKTİF — KAPAT";
                btnClass = "shop-buy-btn equipped toggle-active-btn";
            } else {
                btnLabel = bt("shopActivateBtn") || "⚡ AKTİF ET";
                btnClass = "shop-buy-btn activate-upgrade-btn";
            }
        }

        let statusClass = isOwned ? (isActive ? "equipped" : "owned") : "locked";
        let statusTxt = !isOwned
            ? `${item.cost} ◆`
            : (isActive
                ? (bt("shopActiveBadge") || "✓ AKTİF")
                : (bt("shopDisabledBadge") || "⏸ DEVRE DIŞI"));
        if (isVipModule) {
            if (!isVipActive) {
                statusClass = "vip-exclusive";
                statusTxt = bt("vipBadgeExclusive") || "👑 VIP ÖZEL";
            } else if (isActive) {
                statusClass = "equipped";
                statusTxt = bt("vipModuleActiveBadge") || "✓ AKTİF (VIP)";
            } else {
                statusClass = "vip-included";
                statusTxt = bt("vipBadgeAutoActive") || "👑 VIP DAHİL (KAPALI)";
            }
        }

        const lv1Tag = bt("tierLv1Tag") || "⚡ SV.1";
        const lv2Tag = bt("tierLv2Tag") || "👑 SV.2 VIP MK-II";
        let mk2SectionHtml = "";
        if (!isVipModule) {
            let lv2StateClass = "locked";
            let lv2ControlHtml = "";
            if (!isVipActive) {
                lv2ControlHtml = `<strong>${lv2Tag}:</strong> ${item.vipMk2Desc || item.perkDesc || "👑"}`;
            } else if (isOwned && isActive) {
                lv2StateClass = isMk2On ? "active" : "available";
                const mk2BtnLbl = isMk2On
                    ? (bt("tierMk2DeactivateBtn") || "✓ MK-II AKTİF (KAPAT)")
                    : (bt("tierMk2ActivateBtn") || "👑 MK-II AKTİF ET");
                lv2ControlHtml = `
                    <div class="tier-row-lv2-head">
                        <span><strong>${lv2Tag}:</strong> ${item.vipMk2Desc || item.perkDesc || "👑"}</span>
                        <button type="button" class="tier-mk2-toggle-btn ${isMk2On ? "is-on" : "is-off"}" data-upgrade-id="${item.id}" data-btn-role="mk2">${mk2BtnLbl}</button>
                    </div>
                `;
            } else {
                lv2StateClass = "available";
                lv2ControlHtml = `<strong>${lv2Tag}:</strong> ${item.vipMk2Desc || item.perkDesc || "👑"}`;
            }
            mk2SectionHtml = `
                <div class="upgrade-tiers-box">
                    <div class="tier-row-lv1"><strong>${lv1Tag}:</strong> ${item.perkDesc || "⚡"}</div>
                    <div class="tier-row-lv2 ${lv2StateClass}">${lv2ControlHtml}</div>
                </div>
            `;
        }

        const perkSectionHtml = isVipModule
            ? `<div class="item-perk-pill">${item.perkDesc || "⚡"}</div>`
            : mk2SectionHtml;

        const worldReqHtml = (!isOwned && !isVipModule && reqWorld > 1)
            ? `<span class="world-req-badge">${t("worldLockedBadge", { w: reqWorld }) || `🌍 Dünya ${reqWorld}+`}</span>`
            : "";

        card.innerHTML = `
            <div>
                <div class="shop-card-top">
                    <span class="shop-icon">${item.icon}</span>
                    <div>
                        <h4>${item.title}</h4>
                        <span class="char-status-badge ${statusClass}">${statusTxt}</span>
                        ${worldReqHtml}
                    </div>
                </div>
                ${perkSectionHtml}
                <p>${item.desc}</p>
            </div>
            <button type="button" class="${btnClass}" data-upgrade-id="${item.id}" data-btn-role="main">${btnLabel}</button>
        `;

        if (!isVipModule && !isVipActive) {
            const lv2Row = card.querySelector(".tier-row-lv2");
            if (lv2Row) {
                lv2Row.addEventListener("click", () => {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("vip_cta_click", { placement: "shop_mk2_tier" });
                    }
                    this.openVipStore("shop_mk2_tier");
                });
            }
        }

        const mk2Btn = card.querySelector('.tier-mk2-toggle-btn[data-btn-role="mk2"]');
        if (mk2Btn) {
            mk2Btn.addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggleVipMk2Active(item.id);
                if (typeof onRefresh === "function") onRefresh({ itemId: item.id, btnRole: "mk2" });
            });
        }

        const btn = card.querySelector('button[data-btn-role="main"]');
        btn.addEventListener("click", () => {
            if (isVipModule && !isVipActive) {
                this.openVipStore(vipSource);
                return;
            }
            if ((isVipModule && isVipActive) || (!isVipModule && isOwned)) {
                this.toggleUpgradeActive(item.id);
                if (typeof onRefresh === "function") onRefresh({ itemId: item.id, btnRole: "main" });
                return;
            }
            if (isWorldLocked) {
                this.showQuickToast(t("worldLockedToast", { w: reqWorld }) || `🔒 Bu modülü açmak için Dünya ${reqWorld}'e ulaşmalısın!`, "#ffd166", 3200);
                return;
            }
            if (this.walletCoins < item.cost) {
                this.openInsufficientBalanceModal("crystal", item.cost - this.walletCoins, item.title);
                return;
            }
            this.walletCoins -= item.cost;
            this.ownedItems.push(item.id);
            if (Array.isArray(this.disabledUpgrades)) {
                this.disabledUpgrades = this.disabledUpgrades.filter((x) => x !== item.id);
            }
            window.sfx.buy();
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("upgrade_purchased", {
                    item_id: item.id,
                    category: "upgrade",
                    tier: "lv1",
                    cost: Number(item.cost) || 0
                });
            }
            this.saveProgress();
            if (typeof onRefresh === "function") onRefresh({ itemId: item.id, btnRole: "main" });
        });

        const shopPreviewText = `${item.icon} ${item.title} — ${isMk2On && item.vipMk2Desc ? item.vipMk2Desc : (item.perkDesc || item.desc || "")}`;
        card._applyPreview = () => {
            const pGrid = card.parentElement;
            if (pGrid) pGrid.querySelectorAll(".shop-card.previewing-card").forEach((c) => c.classList.remove("previewing-card"));
            card.classList.add("previewing-card");
            const barEl = document.getElementById("shop-preview-text");
            if (barEl) barEl.textContent = shopPreviewText;
        };
        card.addEventListener("mouseenter", card._applyPreview);
        card.addEventListener("click", (e) => {
            if (e.target && e.target.closest("button, .tier-row-lv2")) return;
            card._applyPreview();
        });

        return card;
    }

    openShop(preserveScroll = false, focusMeta = null) {
        this.updateVipEntryButtonsUI();
        document.getElementById("shop-wallet-coins").textContent = this.walletCoins;
        const container = document.getElementById("shop-items-container");
        const prevScroll = preserveScroll && container ? container.scrollTop : 0;
        container.innerHTML = "";
        if (!preserveScroll) container.scrollTop = 0;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const isVipActive = this.hasVipPass();
        this.resetStudioPreview("screen-shop");

        SHOP_CATALOG.forEach((rawItem) => {
            container.appendChild(
                this.buildShopUpgradeCard(
                    rawItem,
                    isVipActive,
                    t,
                    bt,
                    "shop_vip_upgrade",
                    (meta) => this.openShop(true, meta)
                )
            );
        });

        document.getElementById("screen-shop").classList.remove("hidden");
        if (preserveScroll) container.scrollTop = prevScroll;
        this.syncStudioScrollHint("shop-items-container", "shop-scroll-hint");
        if (focusMeta && focusMeta.itemId && window.MarinextTV && typeof window.MarinextTV.setFocus === "function") {
            const roleSel = focusMeta.btnRole ? `[data-btn-role="${focusMeta.btnRole}"]` : "";
            const targetBtn = container.querySelector(`[data-upgrade-id="${focusMeta.itemId}"]${roleSel}`)
                || container.querySelector(`[data-upgrade-id="${focusMeta.itemId}"]`);
            if (targetBtn && !targetBtn.disabled && (this.isAndroidTvMode() || document.getElementById("screen-shop")?.contains(window.MarinextTV.focusedEl))) {
                window.MarinextTV.setFocus(targetBtn, false);
            }
        }
    }

    getNextTournamentMilestone() {
        const claimedSet = new Set(Array.isArray(this.claimedMilestones) ? this.claimedMilestones : []);
        const maxClearedAll = this.getHighestClearedGlobalLevel();
        return TOURNAMENT_MILESTONES.find((m) => !claimedSet.has(m.id) && m.level > maxClearedAll)
            || TOURNAMENT_MILESTONES.find((m) => !claimedSet.has(m.id))
            || null;
    }

    getMilestoneRewardItemTitle(m) {
        if (!m) return "";
        if (m.heroId) {
            const rawH = HERO_CHARACTERS_CATALOG.find((h) => h.id === m.heroId);
            if (rawH) return (window.getLocalizedHeroItem ? window.getLocalizedHeroItem(rawH, this.lang) : rawH).title || m.heroId;
        }
        if (m.itemId) {
            const rawI = CUSTOMIZE_CATALOG.find((c) => c.id === m.itemId);
            if (rawI) return (window.getLocalizedCustomizeItem ? window.getLocalizedCustomizeItem(rawI, this.lang) : rawI).title || m.itemId;
        }
        return "";
    }

    getNextTournamentMilestoneSummary() {
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const nextM = this.getNextTournamentMilestone();
        if (!nextM) {
            return t("tournamentAllDoneToast") || "🏆 Tebrikler! 30 Etaplık Turnuvanın tamamını fethettin!";
        }
        const itemTitle = this.getMilestoneRewardItemTitle(nextM);
        const parts = [];
        if (nextM.coins > 0) parts.push(`+${nextM.coins} ✪`);
        if (nextM.emeralds > 0) parts.push(`+${nextM.emeralds} ❖`);
        if (nextM.crystals > 0) parts.push(`+${nextM.crystals} ◆`);
        if (itemTitle) parts.push(`${nextM.icon || "🎁"} ${itemTitle}`);
        return t("tournamentNextLabel", { lvl: nextM.level, reward: parts.join(" • ") })
            || `🎯 Sonraki Hedef: Bölüm ${nextM.level} — ${parts.join(" • ")}`;
    }

    updateTournamentStripUI() {
        const strip = document.getElementById("map-tournament-strip");
        if (!strip) return;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const total = TOURNAMENT_MILESTONES.length;
        const maxClearedAll = this.getHighestClearedGlobalLevel();
        const claimedSet = new Set(Array.isArray(this.claimedMilestones) ? this.claimedMilestones : []);
        const doneCount = TOURNAMENT_MILESTONES.filter((m) => claimedSet.has(m.id) || maxClearedAll >= m.level).length;
        const pct = Math.min(100, Math.round((doneCount / total) * 100));

        const lblEl = document.getElementById("tournament-strip-label");
        const nextEl = document.getElementById("tournament-strip-next");
        const fillEl = document.getElementById("tournament-strip-fill");
        if (lblEl) {
            lblEl.textContent = t("tournamentStripLabel", { done: doneCount, total }) || `🏆 TURNUVA ETABI ${doneCount}/${total}`;
        }
        if (nextEl) {
            nextEl.textContent = this.getNextTournamentMilestoneSummary();
        }
        if (fillEl) {
            fillEl.style.width = `${pct}%`;
        }
    }

    checkAndClaimTournamentMilestoneOnVictory() {
        if (this.isTrollMode) return null;
        const completedLvl = this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.selectedLevel || 0) + 1);
        const m = TOURNAMENT_MILESTONES.find((x) => x.level === completedLvl);
        if (!m) return null;
        if (!Array.isArray(this.claimedMilestones)) this.claimedMilestones = [];
        if (this.claimedMilestones.includes(m.id)) return null;

        this.claimedMilestones.push(m.id);
        if (m.coins > 0) this.addGoldCoins(m.coins, false);
        if (m.emeralds > 0) this.addEmeralds(m.emeralds, false);
        if (m.crystals > 0) this.addCrystals(m.crystals, false);
        if (m.itemId && !this.ownedItems.includes(m.itemId)) {
            this.ownedItems.push(m.itemId);
        }
        if (m.heroId) {
            if (!Array.isArray(this.ownedCharacters)) this.ownedCharacters = ["default"];
            if (!this.ownedCharacters.includes(m.heroId)) {
                this.ownedCharacters.push(m.heroId);
            }
        }
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("tournament_milestone_claimed", {
                milestone_id: m.id,
                level: m.level,
                stage: m.stage,
                reward_id: m.itemId || m.heroId || "currency"
            });
        }
        return m;
    }

    openTournamentRewardModal(milestone) {
        if (!milestone) return;
        const modal = document.getElementById("screen-tournament-reward");
        if (!modal) return;
        this._activeTournamentMilestone = milestone;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const itemTitle = this.getMilestoneRewardItemTitle(milestone);

        const iconEl = document.getElementById("tournament-reward-icon");
        const badgeEl = document.getElementById("tournament-reward-badge");
        const titleEl = document.getElementById("tournament-reward-title");
        const subEl = document.getElementById("tournament-reward-sub");
        const pillsEl = document.getElementById("tournament-reward-pills");
        const inspectBtn = document.getElementById("btn-tournament-inspect");
        const contBtn = document.getElementById("btn-tournament-continue");

        if (iconEl) iconEl.textContent = milestone.icon || "🏆";
        if (badgeEl) badgeEl.textContent = t("tournamentModalBadge", { stage: milestone.stage, total: TOURNAMENT_MILESTONES.length }) || `🏆 TURNUVA ETABI ${milestone.stage}/${TOURNAMENT_MILESTONES.length}`;
        if (titleEl) titleEl.textContent = t("tournamentModalTitle", { lvl: milestone.level }) || `Bölüm ${milestone.level} Turnuva Ödülü Açıldı!`;
        if (subEl) {
            subEl.textContent = itemTitle
                ? (t("tournamentModalSubItem", { item: itemTitle }) || `Harika ilerleme! "${itemTitle}" ve turnuva ganimetlerin hesabına tanımlandı. Hemen önizleyip kuşanabilirsin!`)
                : (t("tournamentModalSub") || "Harika ilerleme! Turnuva ganimetlerin cüzdanına eklendi.");
        }
        if (pillsEl) {
            const pills = [];
            if (milestone.coins > 0) pills.push(`<span class="tournament-reward-pill">+${milestone.coins} ✪</span>`);
            if (milestone.emeralds > 0) pills.push(`<span class="tournament-reward-pill">+${milestone.emeralds} ❖</span>`);
            if (milestone.crystals > 0) pills.push(`<span class="tournament-reward-pill">+${milestone.crystals} ◆</span>`);
            if (itemTitle) pills.push(`<span class="tournament-reward-pill" style="border-color:#ffd166;color:#ffd166;">${milestone.icon || "✨"} ${itemTitle}</span>`);
            pillsEl.innerHTML = pills.join("");
        }
        if (inspectBtn) {
            inspectBtn.textContent = t("tournamentInspectBtn") || "✨ Ödülü İncele & Aktif Et →";
            inspectBtn.classList.toggle("hidden", !(milestone.heroId || milestone.itemId || milestone.crystals > 0));
        }
        if (contBtn) {
            contBtn.textContent = t("tournamentContinueBtn") || "▶ Sonraki Bölüme Geç";
        }

        if (window.sfx && typeof window.sfx.emerald === "function") window.sfx.emerald();
        modal.classList.remove("hidden");
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(40);
        }
    }

    openRewardDestination(milestone) {
        if (!milestone) return;
        const highlightAndFocus = (containerId, selector, focusTargetSelector) => {
            requestAnimationFrame(() => {
                const container = document.getElementById(containerId);
                if (!container) return;
                const card = container.querySelector(selector);
                if (!card) return;
                card.classList.add("reward-highlight-card");
                if (typeof card._applyPreview === "function") card._applyPreview();
                try {
                    card.scrollIntoView({ behavior: "smooth", block: "center" });
                } catch (e) {}
                const fBtn = card.querySelector(focusTargetSelector || "button");
                if (fBtn && window.MarinextTV && typeof window.MarinextTV.setFocus === "function") {
                    window.MarinextTV.setFocus(fBtn, false);
                }
                setTimeout(() => card.classList.remove("reward-highlight-card"), 3200);
            });
        };

        if (milestone.heroId) {
            this.activeCharFilter = "all";
            document.querySelectorAll("#char-filter-tabs .char-filter-tab").forEach((b) => {
                b.classList.toggle("active", b.getAttribute("data-char-filter") === "all");
            });
            this.openCharacterStudio();
            highlightAndFocus("char-items-container", `[data-hero-id="${milestone.heroId}"]`);
        } else if (milestone.itemId) {
            const targetTab = milestone.category || "skin";
            this.activeCustTab = targetTab;
            document.querySelectorAll("#screen-customize .cust-tab").forEach((b) => {
                b.classList.toggle("active", b.getAttribute("data-tab") === targetTab);
            });
            this.openCustomizeStudio();
            this.ensureActiveStudioTabVisible("#screen-customize .cust-tabs");
            highlightAndFocus("cust-items-container", `[data-item-id="${milestone.itemId}"]`);
        } else {
            this.openShop();
            highlightAndFocus("shop-items-container", ".shop-card:not(.world-locked-card)");
        }
    }

    updateMapUI() {
        this.syncAct2Milestones();
        this.updateTournamentStripUI();
        const isUnlocked = Boolean(this.act2Unlocked || this._devAct2Override);
        const effCampUnlocked = this.getEffectiveUnlockedLevels();
        const effAct2Unlocked = this.getEffectiveUnlockedAct2Levels();
        if (!isUnlocked && this.isAct2Mode) {
            this.isAct2Mode = false;
        }
        if (this.selectedLevel >= effCampUnlocked) {
            this.selectedLevel = Math.max(0, effCampUnlocked - 1);
        }
        if (this.selectedAct2Level >= effAct2Unlocked) {
            this.selectedAct2Level = Math.max(0, effAct2Unlocked - 1);
        }
        if (!isUnlocked && this.selectedWorldFilter >= 10) {
            this.selectedWorldFilter = Math.min(9, Math.floor(this.selectedLevel / 10));
        }
        const hasAct2Nodes = Boolean(document.querySelector('#level-nodes-container .map-node[data-mode="act2"]'));
        if (hasAct2Nodes !== isUnlocked) {
            this.buildMapNodes();
        }
        document.getElementById("map-wallet-coins").textContent = this.walletCoins;
        document.getElementById("map-wallet-emeralds").textContent = this.walletEmeralds;
        const mapGoldEl = document.getElementById("map-wallet-goldcoins");
        if (mapGoldEl) mapGoldEl.textContent = this.walletGoldCoins || 0;

        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const act2Btn = document.getElementById("btn-map-act2");
        const act2Icon = document.getElementById("act2-btn-icon");
        const act2Text = document.getElementById("act2-btn-text");
        if (act2Btn) {
            act2Btn.classList.toggle("locked", !isUnlocked);
            act2Btn.classList.toggle("unlocked", isUnlocked);
            act2Btn.classList.toggle("active-mode", Boolean(isUnlocked && this.isAct2Mode));
            act2Btn.classList.toggle("act2-new-highlight", Boolean(isUnlocked && (this.unlockedAct2Levels || 1) <= 1 && !this.isAct2Mode));
            if (act2Icon) act2Icon.textContent = isUnlocked ? (this.isAct2Mode ? "🌍" : "🌌") : "❓";
            if (act2Text) {
                act2Text.textContent = isUnlocked
                    ? (this.isAct2Mode ? (t("act2BtnBackCampaign") || "KAMPANYA 1-100") : (t("act2BtnUnlocked") || "ÖTE EVREN"))
                    : (t("act2BtnLocked") || "???");
            }
            act2Btn.title = isUnlocked
                ? (this.isAct2Mode ? (t("act2BtnBackCampaign") || "1-100 Kampanya Haritasına Dön") : (t("act2BtnUnlocked") || "Öte Evren Dünyaları (101-150)"))
                : (t("act2BtnLockedTitle") || "100. Bölümü Bitir — Sürpriz Öte Evren");
        }

        const badgeEl = document.getElementById("map-season-badge");
        const tvLockedDemo = this.isAndroidTvMode() && !this.hasTvFullAccess();
        const effTvLimit = this.getEffectiveTvFreeLevelLimit();
        if (badgeEl) {
            if (tvLockedDemo) {
                const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
                badgeEl.textContent = bt("tvMapDemoBanner", { limit: effTvLimit, next: effTvLimit + 1 })
                    || `📺 ANDROID TV • 1–${effTvLimit} ÜCRETSİZ | ${effTvLimit + 1}–200 TAM SÜRÜM / VIP`;
            } else if (this.isAct2Mode) {
                badgeEl.textContent = t("act2SeasonBadge") || "🌌 ÖTE EVREN • DÜNYA 11–15 (BÖLÜM 101–150)";
            } else {
                badgeEl.textContent = d.seasonBadge || d.mapSeasonBadge || "100 BÖLÜM • 10 DÜNYA TAM SÜRÜM";
            }
        }

        let selectedNodeEl = null;
        document.querySelectorAll('#level-nodes-container .map-node[data-mode="campaign"]').forEach((node) => {
            const idx = Number(node.getAttribute("data-level")) || 0;
            const worldIdx = Math.floor(idx / 10);
            const visibleInFilter = this.selectedWorldFilter === -1 || this.selectedWorldFilter === worldIdx;
            node.style.display = visibleInFilter ? "" : "none";
            const isTvGateLocked = tvLockedDemo && idx >= effTvLimit;
            node.classList.toggle("unlocked", !isTvGateLocked && idx < effCampUnlocked);
            node.classList.toggle("tv-demo-locked", isTvGateLocked);
            const isSel = !this.isAct2Mode && idx === this.selectedLevel;
            node.classList.toggle("selected", isSel);
            if (isSel && visibleInFilter) selectedNodeEl = node;
            const circleEl = node.querySelector(".node-circle");
            if (circleEl && window.LEVEL_INFO && window.LEVEL_INFO[idx]) {
                circleEl.textContent = isTvGateLocked ? "🔒" : (window.LEVEL_INFO[idx].isBossLevel ? "☠" : String(idx + 1));
            }
            const labelEl = node.querySelector(".node-label");
            if (labelEl) {
                labelEl.textContent = this.getLocalizedLevelInfo(idx, false).shortName;
            }
            const stars = this.starsPerLevel[idx] || 0;
            const starEl = document.getElementById(`stars-${idx}`);
            if (starEl) {
                starEl.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
            }
        });

        document.querySelectorAll('#level-nodes-container .map-node[data-mode="act2"]').forEach((node) => {
            const idx = Number(node.getAttribute("data-act2-level")) || 0;
            const worldIdx = 10 + Math.floor(idx / 10);
            const visibleInFilter = isUnlocked && (this.selectedWorldFilter === -1 || this.selectedWorldFilter === worldIdx);
            node.style.display = visibleInFilter ? "" : "none";
            node.classList.toggle("unlocked", !tvLockedDemo && idx < effAct2Unlocked);
            node.classList.toggle("tv-demo-locked", tvLockedDemo);
            const isSel = this.isAct2Mode && idx === this.selectedAct2Level;
            node.classList.toggle("selected", isSel);
            if (isSel && visibleInFilter) selectedNodeEl = node;
            const labelEl = node.querySelector(".node-label");
            if (labelEl) {
                labelEl.textContent = this.getLocalizedLevelInfo(idx, false, true).shortName;
            }
            const stars = (this.starsPerAct2Level && this.starsPerAct2Level[idx]) || 0;
            const starEl = document.getElementById(`stars-act2-${idx}`);
            if (starEl) {
                starEl.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
            }
        });

        if (selectedNodeEl && typeof selectedNodeEl.scrollIntoView === "function") {
            requestAnimationFrame(() => {
                try {
                    selectedNodeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                } catch (e) {}
            });
        }

        if (this.isAct2Mode) {
            const info = this.getLocalizedLevelInfo(this.selectedAct2Level, false, true);
            document.getElementById("preview-world").textContent = info.world;
            document.getElementById("preview-title").textContent = info.name;
            document.getElementById("preview-desc").textContent = info.desc;
            const playBtn = document.getElementById("btn-play-level");
            if (playBtn) {
                const dispN = info.displayNumber || (101 + this.selectedAct2Level);
                playBtn.textContent = `${d.levelWord ? d.levelWord.toUpperCase() + " " + dispN + " • " : ""}${d.btnPlayLevel || "BÖLÜME BAŞLA ▶"}`;
                playBtn.classList.add("play-btn-guiding");
            }
            return;
        }

        const info = this.getLocalizedLevelInfo(this.selectedLevel, false);
        document.getElementById("preview-world").textContent = info.world;
        document.getElementById("preview-title").textContent = info.name;
        document.getElementById("preview-desc").textContent = info.desc;

        const playBtn = document.getElementById("btn-play-level");
        if (playBtn) {
            playBtn.textContent = `${d.levelWord ? d.levelWord.toUpperCase() + " " + (this.selectedLevel + 1) + " • " : ""}${d.btnPlayLevel || "BÖLÜME BAŞLA ▶"}`;
            playBtn.classList.add("play-btn-guiding");
        }
    }

    startLevel(levelIdx, isTroll = this.isTrollMode, isAct2 = this.isAct2Mode) {
        const effTroll = Boolean(isTroll);
        const effAct2 = !effTroll && Boolean(isAct2);
        if (this.isLevelLockedByTvDemo(levelIdx, effTroll, effAct2)) {
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("tv_paywall_shown", {
                    level: effAct2 ? (101 + levelIdx) : (levelIdx + 1),
                    is_troll: effTroll,
                    is_act2: effAct2,
                    source: "start_level"
                });
            }
            this.openVipStore(effTroll ? "tv_troll_gate" : "tv_level_gate");
            return;
        }
        if (this._pendingVipExpiryFinalize) {
            this.finalizePendingVipExpiry();
        } else if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
            this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
        }
        this.cancelRatePromptTimer();
        this._pausedByRateModal = false;
        if (window.MarinextTvPad) window.MarinextTvPad._introShownThisRun = true;
        this.clearAdPauseState();
        this.resetInputs();
        this.resizeCanvas();
        this._pendingResumeAfterVictoryMode = "";
        this.isTrollMode = Boolean(isTroll);
        this.isAct2Mode = !this.isTrollMode && Boolean(isAct2);
        this._lastFailReason = null;
        this._maxOverworldX = 120;
        this._levelAttemptStartMs = Date.now();
        let data;
        if (this.isTrollMode) {
            this.selectedTrollLevel = levelIdx;
            data = window.createTrollLevelData(levelIdx);
        } else if (this.isAct2Mode && typeof window.createAct2LevelData === "function") {
            this.selectedAct2Level = levelIdx;
            this.selectedAct2WorldFilter = Math.min(4, Math.floor(levelIdx / 10));
            this.selectedWorldFilter = 10 + this.selectedAct2WorldFilter;
            data = window.createAct2LevelData(levelIdx);
            if (!this._devAct2Override) this.saveProgress(false);
        } else {
            this.isAct2Mode = false;
            this.selectedLevel = levelIdx;
            this.selectedWorldFilter = Math.min(9, Math.floor(levelIdx / 10));
            data = window.createLevelData(levelIdx);
            if (!this._devAct2Override) this.saveProgress(false);
        }
        this.level = data;
        this.levelInfo = data.info;
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent('level_start', {
                level: this.isAct2Mode ? (101 + levelIdx) : (levelIdx + 1),
                is_troll: this.isTrollMode,
                is_act2: this.isAct2Mode,
                in_sub_chamber: "0",
                world_id: (data.info && data.info.worldId) || "",
                scenario_type: (data.info && data.info.scenarioType) || "campaign"
            });
        }
        this.solids = data.solids;
        this.hazards = (data.hazards || []).map((hz, idx) => ({
            ...hz,
            hazardKind: hz.hazardKind || hz.type || (idx % 2 === 1 ? "electric" : "lava"),
            animSeed: idx * 1.73 + 0.4
        }));
        this.signs = data.signs;
        this.portal = data.portal;
        this.teleporters = data.teleporters || [];
        this.gravityZones = data.gravityZones || [];
        this.reverseGravityZones = data.reverseGravityZones || [];
        this.phaseBlocks = (data.phaseBlocks || []).map((pb) => ({ ...pb }));
        this.crackedBlocks = (data.crackedBlocks || []).map((cb) => ({ ...cb, broken: false }));
        this.relicChests = (data.relicChests || []).map((rc) => ({
            ...rc,
            opened: Boolean(this.act2RelicsOpened && this.act2RelicsOpened[rc.chestId])
        }));
        this.sealKeys = (data.sealKeys || []).map((sk) => ({ ...sk, collected: false }));
        this.bubbleStations = (data.bubbleStations || []).map((bs) => ({ ...bs, cooldown: 0 }));
        this.sporeClouds = (data.sporeClouds || []).map((sc) => ({ ...sc }));
        this.shieldPads = (data.shieldPads || []).map((sp) => ({ ...sp, cooldown: 0 }));
        this.chaseWall = data.chaseWall ? { ...data.chaseWall } : null;
        this.risingHazard = data.risingHazard ? { ...data.risingHazard } : null;
        this.timeSlowTimer = 0;
        this.timeSlowCooldown = 0;
        this.phaseBlockState = 0;
        this.collectedSealKeys = 0;
        this.droneTargetTimer = 0;
        this.droneZapPos = null;
        this.jumpPads = (data.jumpPads || []).map((jp) => ({ ...jp, anim: 0 }));
        this.trollSpringTraps = (data.trollSpringTraps || []).map((sp) => ({ ...sp, anim: 0 }));
        this.trollAmbushZones = (data.trollAmbushZones || []).map((az) => ({ ...az }));
        this.windZones = (data.windZones || []).map((wz) => ({ ...wz }));
        this.laserGates = (data.laserGates || []).map((lg) => ({ ...lg }));
        this.subChamber = data.subChamber
            ? {
                  ...data.subChamber,
                  pipeIn: { ...data.subChamber.pipeIn },
                  pipeReturn: { ...data.subChamber.pipeReturn },
                  pipeArrival: { ...data.subChamber.pipeArrival },
                  pipeOut: { ...data.subChamber.pipeOut },
                  exitHoldTimer: 0,
                  needsExitCabin: false,
                  activeEntryCabin: "pipeIn",
                  activeExitCabin: "pipeOut"
              }
            : null;
        this.inSubChamber = false;
        this.levelTick = 0;
        this.uraniumBombs = [];
        this.uraniumExplosions = [];
        this.pendingTrollDeathTimer = 0;

        this.checkpoints = (data.checkpoints || []).map((cp) => ({
            x: cp.x,
            y: cp.y,
            w: 36,
            h: 64,
            activated: false,
            isTrollFakeCheckpoint: Boolean(cp.isTrollFakeCheckpoint)
        }));
        this.activeCheckpoint = null;
        this.checkpointFreeReviveUsed = false;
        this.levelTimeLimitSec = 0;
        this.levelTimeLeftSec = 0;
        this.timeExtensionsUsed = 0;
        this._isTimeExpiredModal = false;
        this._lastTimerWarnSec = -1;
        this._bossPowerUpDamageMult = 1;

        this.mysteryBlocks = data.mysteryBlocks.map((b) => ({
            x: b.x,
            y: b.y,
            baseY: b.y,
            w: window.TILE_SIZE,
            h: window.TILE_SIZE,
            content: b.content,
            hit: false,
            bounce: 0,
            isMystery: true
        }));

        this.movingPlatforms = data.movingPlatforms.map((mp) => ({
            ...mp,
            t: -Math.PI / 2,
            prevX: mp.x,
            prevY: mp.y,
            currentVx: 0,
            currentVy: 0,
            isMovingPlatform: true
        }));

        this.crumblePlatforms = (data.crumblePlatforms || []).map((cp) => ({
            ...cp,
            state: "idle",
            timer: 0,
            isCrumble: true
        }));

        this.saws = (data.saws || []).map((s) => ({
            ...s,
            t: Math.random() * Math.PI * 2,
            angle: 0
        }));

        this.stalactites = (data.stalactites || []).map((st) => ({
            x: st.x,
            y: st.y,
            baseY: st.y,
            w: 28,
            h: 46,
            state: "hanging",
            vy: 0,
            respawnTimer: 0,
            isSubChamberStalactite: Boolean(st.isSubChamberStalactite)
        }));

        this.coins = data.coins.map((c) => ({
            x: c.x,
            y: c.y,
            type: c.type,
            isTrollTeleport: Boolean(c.isTrollTeleport),
            isSubMissionOrb: Boolean(c.isSubMissionOrb),
            collected: false,
            anim: Math.random() * 6
        }));

        this.totalLevelEmeralds = this.coins.filter((c) => c.type === "emerald" && !c.isTrollTeleport).length;
        this.collectedEmeralds = 0;

        this.enemies = data.enemies.map((e) => {
            const en = new window.Enemy(e, levelIdx);
            en.isSubMissionEnemy = Boolean(e.isSubMissionEnemy);
            en.isSplitChild = Boolean(e.isSplitChild);
            return en;
        });
        this.boss = data.bossConfig ? new window.AbyssBoss(data.bossConfig) : null;

        this.player = new window.Player(120, 12 * window.TILE_SIZE - 60, {
            ...this.getPlayerUpgrades(),
            underwater: Boolean(data.info && data.info.underwater)
        });
        this.syncAbilityTouchButtonsUI();
        this.act2EnemiesDefeated = 0;
        this.quotaResumeCredit = { em: 0, cr: 0, gc: 0, keys: 0, enemies: 0, relics: 0 };
        this.portalQuotaUnlockedNotified = false;
        this.portalLockedBounceTick = -999;
        this.portalQuotaBlockedLogged = false;
        if (
            this.savedCheckpoint &&
            Number(this.savedCheckpoint.level) === Number(levelIdx) &&
            Boolean(this.savedCheckpoint.isTroll) === Boolean(this.isTrollMode) &&
            Boolean(this.savedCheckpoint.isAct2) === Boolean(this.isAct2Mode) &&
            Number.isFinite(Number(this.savedCheckpoint.x)) &&
            Number.isFinite(Number(this.savedCheckpoint.y))
        ) {
            const cpFreeUsed = Boolean(this.savedCheckpoint.freeReviveUsed);
            this.activeCheckpoint = {
                x: Number(this.savedCheckpoint.x),
                y: Number(this.savedCheckpoint.y),
                freeReviveUsed: cpFreeUsed
            };
            this.checkpointFreeReviveUsed = cpFreeUsed;
            this.player.x = this.activeCheckpoint.x;
            this.player.y = this.activeCheckpoint.y - 10;
            for (const cp of this.checkpoints) {
                if (cp.x <= this.activeCheckpoint.x + 24) {
                    cp.activated = true;
                }
            }
            const cpXBound = this.activeCheckpoint.x - 24;
            const behindCoins = this.coins.filter((c) => !c.isTrollTeleport && c.y < 900 && c.x < cpXBound);
            const bEm = behindCoins.filter((c) => c.type === "emerald").length;
            const bCr = behindCoins.filter((c) => c.type === "coin" || !c.type).length;
            const bGc = behindCoins.filter((c) => c.type === "gold_coin").length;

            let passedKeys = 0;
            for (const sk of (this.sealKeys || [])) {
                if (!sk.collected && sk.x < cpXBound) {
                    sk.collected = true;
                    passedKeys++;
                }
            }
            const savedKeys = Number(this.savedCheckpoint.quotaKeys) || 0;
            this.collectedSealKeys = Math.max(savedKeys, passedKeys);

            let passedRelics = 0;
            for (const rc of (this.relicChests || [])) {
                if (!rc.opened && rc.x < cpXBound) {
                    rc.opened = true;
                    passedRelics++;
                }
            }
            const savedRelics = Number(this.savedCheckpoint.quotaRelics) || 0;

            let passedEnemies = 0;
            for (const en of (this.enemies || [])) {
                if (!en.isSubMissionEnemy && !en.isSplitChild && en.x < cpXBound) {
                    en._countedInQuota = true;
                    passedEnemies++;
                }
            }
            const savedEnemies = Number(this.savedCheckpoint.quotaEnemies) || 0;

            this.quotaResumeCredit = {
                em: Math.max(Number(this.savedCheckpoint.quotaEm) || 0, Math.floor(bEm * 0.7)),
                cr: Math.max(Number(this.savedCheckpoint.quotaCr) || 0, Math.floor(bCr * 0.7)),
                gc: Math.max(Number(this.savedCheckpoint.quotaGc) || 0, Math.floor(bGc * 0.7)),
                keys: Math.max(0, savedKeys - passedKeys),
                enemies: Math.max(savedEnemies, passedEnemies),
                relics: Math.max(0, savedRelics - passedRelics)
            };
        }
        this.player.prevX = this.player.x;
        this.player.prevY = this.player.y;
        this._maxOverworldX = Math.max(120, this.player.x);
        this.player.inTeleporter = false;
        this.resetInputs();
        if (document.activeElement && document.activeElement.tagName === "BUTTON") {
            document.activeElement.blur();
        }
        this.powerUps = [];
        this.fireballs = [];
        this.particles = [];
        if (Array.isArray(this.floatingTexts)) {
            for (const ft of this.floatingTexts) {
                if (ft && typeof ft.dispose === "function") ft.dispose();
            }
        }
        this.floatingTexts = [];
        this.invalidateHudCache();

        this.collectedCoins = 0;
        this.collectedGoldCoins = 0;
        this.reviveUsedInLevel = false;
        this.reviveCountInLevel = 0;
        this.phoenixAutoReviveUsedInLevel = false;
        this.doubleRewardUsedInLevel = false;
        this.score = 0;
        this.invalidateSafeTopCache();
        this._bgSkyGradKey = "";
        this._lastFrozenDrawKey = "";
        this._mapBgDirty = true;
        const lvViewW = this.viewW || 1280;
        const lvDefaultCamY = this.getDefaultMainCameraY();
        this.camera.x = Math.max(0, this.player.x - lvViewW * 0.35);
        this.camera.y = lvDefaultCamY;
        this.camera.prevX = this.camera.x;
        this.camera.prevY = lvDefaultCamY;
        this.camera.shake = 0;
        this.accumulator = 0;
        this.lastTime = performance.now();
        this.fpsFrames = 0;
        this.fpsLastCheck = performance.now();
        this.levelStartTimeMs = performance.now();

        this.stopAct2CelebrationAnim();
        this._pendingLevel100VictoryModal = false;
        this._celFromLevel100Victory = false;
        this._studioReturnModalState = null;
        this._victoryEpoch = (this._victoryEpoch || 0) + 1;
        ["screen-map", "screen-shop", "screen-customize", "screen-character", "screen-modal", "screen-settings", "screen-profile", "screen-avatar-picker", "screen-insufficient-balance", "screen-language", "screen-troll", "screen-tournament-reward", "screen-ad-overlay", "screen-ad-consent", "screen-privacy", "screen-terms", "screen-whats-new", "screen-feedback", "screen-leaderboard", "screen-rate-app", "screen-tutorial", "screen-update", "screen-vip-store", "screen-vip-expired", "screen-act2-locked", "screen-act2-celebration", "screen-tv-pad", "screen-tv-pad-intro", "screen-mobile-pad", "web-play-install-card"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.classList.add("hidden");
        });
        if (window.MarinextTvPad && typeof window.MarinextTvPad.stopRemoteTextEdit === "function") {
            window.MarinextTvPad.stopRemoteTextEdit(false);
        }
        const act2BannerReset = document.getElementById("modal-act2-banner");
        if (act2BannerReset) act2BannerReset.classList.add("hidden");
        const nextBtnReset = document.getElementById("btn-next-level");
        if (nextBtnReset) nextBtnReset.classList.remove("btn-next-act2-cta");
        if (this._preloadAdTimer) {
            clearTimeout(this._preloadAdTimer);
            this._preloadAdTimer = null;
        }
        if (!this.isAndroidTvMode() && !this.hasVipPass()) {
            this._preloadAdTimer = setTimeout(() => {
                this._preloadAdTimer = null;
                if (this.state === "playing" && !this.hasVipPass()) this.preloadRewardedAd();
            }, 900);
        }
        document.getElementById("hud").classList.remove("hidden");
        const touchControlsEl = document.getElementById("touch-controls");
        if (touchControlsEl) {
            touchControlsEl.classList.toggle("hidden", this.isAndroidTvMode());
        }
        if (this.activeCheckpoint) {
            document.getElementById("hud-checkpoint").classList.remove("hidden");
        } else {
            document.getElementById("hud-checkpoint").classList.add("hidden");
        }
        const locInfo = this.getLocalizedLevelInfo(levelIdx, this.isTrollMode, this.isAct2Mode);
        const hudLvlEl = document.getElementById("hud-level-name");
        if (hudLvlEl) {
            hudLvlEl.textContent = locInfo.name;
            hudLvlEl.style.color = this.isTrollMode ? "#ff2a85" : "#00f2fe";
        }

        const bossHud = document.getElementById("boss-hud");
        const bossFillReset = document.getElementById("boss-bar-fill");
        if (bossFillReset) bossFillReset.style.transform = "scaleX(1)";
        if (this.boss) {
            bossHud.classList.remove("hidden");
            document.getElementById("boss-hud-name").textContent = String(locInfo.shortName || locInfo.name || "BOSS").toUpperCase();
            if (
                this.pendingBossPowerUp &&
                this.pendingBossPowerUp.levelIdx === levelIdx &&
                Boolean(this.pendingBossPowerUp.isTroll) === Boolean(this.isTrollMode) &&
                Boolean(this.pendingBossPowerUp.isAct2) === Boolean(this.isAct2Mode)
            ) {
                this.pendingBossPowerUp = null;
                this.player.hp = Math.min(5, (this.player.hp || 3) + 1);
                this.player.hasShield = true;
                this._bossPowerUpDamageMult = 1.2;
                const boostMsg = (window.getMarinextUiText && window.getMarinextUiText(this.lang, "toastBossPowerupApplied"))
                    || "⚔️ BOSS GÜÇLENDİRMESİ AKTİF! (+1 ♥ • 🛡 KALKAN • +%20 HASAR)";
                this.showQuickToast(boostMsg, "#06d6a0", 3400);
            }
        } else {
            bossHud.classList.add("hidden");
            this.pendingBossPowerUp = null;
        }

        this.state = "playing";
        this._lastFrozenDrawKey = "";
        this.updateGuideToggleUI();
        this.syncInputModeHUD();
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
        if (window.MarinextTV && typeof window.MarinextTV.ensurePollActive === "function") {
            window.MarinextTV.ensurePollActive();
        }
        window.sfx.startBGM(this.levelInfo.isBossLevel);
        this.computeLevelPortalQuota();
        this.levelTimeLimitSec = this.computeLevelTimeLimitSec();
        this.levelTimeLeftSec = this.levelTimeLimitSec;
        this.timeExtensionsUsed = 0;
        this._isTimeExpiredModal = false;
        this._lastTimerWarnSec = -1;
        this.invalidateSafeTopCache();
        this.updateHUD();
        this.accumulator = 0;
        this.lastTime = performance.now();
        this.fpsFrames = 0;
        this.fpsLastCheck = performance.now();
        this._fpsWarmupUntil = performance.now() + 450;
        this._perfLowSamples = 0;
        this._perfTierLowSamples = 0;
    }

    computeLevelPortalQuota() {
        const mainItems = (this.coins || []).filter((c) => !c.isTrollTeleport && c.y < 900);
        const mainEmeralds = mainItems.filter((c) => c.type === "emerald").length;
        const mainCrystals = mainItems.filter((c) => c.type === "coin" || !c.type).length;
        const mainGold = mainItems.filter((c) => c.type === "gold_coin").length;
        const mainKeys = (this.sealKeys || []).length;
        const mainEnemies = (this.enemies || []).filter((e) => !e.isSubMissionEnemy && !e.isSplitChild).length;
        const mainRelics = (this.relicChests || []).length;
        const isBossStage = Boolean(this.boss) || Boolean(this.levelInfo && this.levelInfo.isBossLevel);

        if (isBossStage || !this.portal) {
            this.portalQuotaConfig = {
                enabled: false,
                reqEmeralds: 0,
                reqCrystals: 0,
                reqGold: 0,
                reqKeys: 0,
                reqEnemies: 0,
                reqRelics: 0,
                mainEmeralds,
                mainCrystals,
                mainGold,
                mainKeys,
                mainEnemies,
                mainRelics
            };
            return;
        }

        const safeReq = (total, ratio, minWhenActive = 1, margin = 1) => {
            if (total <= 0 || ratio <= 0) return 0;
            const maxAllowed = total >= 5
                ? Math.max(1, total - Math.max(margin, 2))
                : Math.max(1, total - (total >= 2 ? 1 : 0));
            return Math.min(maxAllowed, Math.max(minWhenActive, Math.round(total * ratio)));
        };

        if (this.isTrollMode) {
            const trollIdx = Math.max(0, Math.min(49, Number(this.selectedTrollLevel) || 0));
            const tier = Math.floor(trollIdx / 10) + 1;
            const emR = Math.min(0.65, 0.25 + (tier - 1) * 0.09);
            const crR = Math.min(0.58, 0.20 + (tier - 1) * 0.08);
            const gcR = tier >= 2 ? Math.min(0.50, 0.22 + (tier - 2) * 0.08) : 0;
            const enR = Math.min(0.85, 0.50 + (tier - 1) * 0.10);

            const reqEmeralds = safeReq(mainEmeralds, emR, 2, 2);
            const reqCrystals = safeReq(mainCrystals, crR, 4, 3);
            const reqGold = tier >= 2 ? safeReq(mainGold, gcR, 2, 2) : 0;
            const reqEnemies = mainEnemies >= 1
                ? Math.max(1, Math.min(mainEnemies, Math.round(mainEnemies * enR)))
                : 0;

            this.portalQuotaConfig = {
                enabled: reqEmeralds > 0 || reqCrystals > 0 || reqGold > 0 || reqEnemies > 0,
                reqEmeralds,
                reqCrystals,
                reqGold,
                reqKeys: 0,
                reqEnemies,
                reqRelics: 0,
                mainEmeralds,
                mainCrystals,
                mainGold,
                mainKeys: 0,
                mainEnemies,
                mainRelics: 0
            };
            if (this.getPortalQuotaStatus().unlocked) {
                this.portalQuotaUnlockedNotified = true;
            }
            return;
        }

        if (this.isAct2Mode) {
            const act2Idx = Math.max(0, Math.min(49, Number(this.selectedAct2Level) || 0));
            const a2World = Math.floor(act2Idx / 10) + 1;
            const pos = (act2Idx % 10) + 1;
            const scenario = (this.levelInfo && this.levelInfo.scenarioType) || "standard_act2";
            const isRush = scenario === "escape_chase" || scenario === "vertical_ascent";

            const emR = Math.min(0.78, (isRush ? 0.45 : 0.62) + (a2World - 1) * 0.04);
            const crR = Math.min(0.72, (isRush ? 0.40 : 0.55) + (a2World - 1) * 0.04);
            const gcR = Math.min(0.68, (isRush ? 0.38 : 0.52) + (a2World - 1) * 0.04);
            const enR = Math.min(0.84, (isRush ? 0.45 : 0.72) + (a2World - 1) * 0.03);

            const reqEmeralds = safeReq(mainEmeralds, emR, 4, 2);
            const reqCrystals = safeReq(mainCrystals, crR, 6, 3);
            const reqGold = safeReq(mainGold, gcR, 4, 2);
            const reqEnemies = mainEnemies >= 2 ? safeReq(mainEnemies, enR, 2, 1) : mainEnemies;
            const reqKeys = Math.min((this.portal && this.portal.requiredKeys) || mainKeys, mainKeys);
            const requireRelicHere = (a2World === 2 && pos === 9) || (a2World >= 3 && mainRelics > 0);
            const reqRelics = (requireRelicHere && mainRelics > 0) ? 1 : 0;

            this.portalQuotaConfig = {
                enabled: reqEmeralds > 0 || reqCrystals > 0 || reqGold > 0 || reqKeys > 0 || reqEnemies > 0 || reqRelics > 0,
                reqEmeralds,
                reqCrystals,
                reqGold,
                reqKeys,
                reqEnemies,
                reqRelics,
                mainEmeralds,
                mainCrystals,
                mainGold,
                mainKeys,
                mainEnemies,
                mainRelics
            };
            if (this.getPortalQuotaStatus().unlocked) {
                this.portalQuotaUnlockedNotified = true;
            }
            return;
        }

        const idx = Math.max(0, Math.min(99, Number(this.selectedLevel) || 0));
        const lvlNum = idx + 1;
        const world = Math.floor(idx / 10) + 1;
        const pos = (idx % 10) + 1;

        const emR = Math.min(0.64, 0.22 + (world - 1) * 0.045 + (pos >= 7 ? 0.03 : 0));
        const crR = Math.min(0.56, 0.18 + (world - 1) * 0.04 + (pos >= 7 ? 0.03 : 0));
        const gcR = world >= 2 ? Math.min(0.52, 0.20 + (world - 2) * 0.04) : 0;
        const enR = lvlNum === 1 ? 0.30 : Math.min(0.75, 0.36 + (world - 1) * 0.042 + (pos >= 8 ? 0.04 : 0));

        const reqEmeralds = safeReq(mainEmeralds, emR, lvlNum === 1 ? 2 : 3, 2);
        const reqCrystals = safeReq(mainCrystals, crR, lvlNum === 1 ? 4 : 5, 3);
        const reqGold = world >= 2 ? safeReq(mainGold, gcR, 2, 2) : 0;
        const reqEnemies = mainEnemies >= 2
            ? safeReq(mainEnemies, enR, 1, 1)
            : ((mainEnemies === 1 && world >= 2) ? 1 : 0);

        this.portalQuotaConfig = {
            enabled: reqEmeralds > 0 || reqCrystals > 0 || reqGold > 0 || reqEnemies > 0,
            reqEmeralds,
            reqCrystals,
            reqGold,
            reqKeys: 0,
            reqEnemies,
            reqRelics: 0,
            mainEmeralds,
            mainCrystals,
            mainGold,
            mainKeys: 0,
            mainEnemies,
            mainRelics: 0
        };
        if (this.getPortalQuotaStatus().unlocked) {
            this.portalQuotaUnlockedNotified = true;
        }
    }

    computeLevelTimeLimitSec() {
        const isBossStage = Boolean(this.boss) || Boolean(this.levelInfo && this.levelInfo.isBossLevel);
        let baseSec = 0;

        if (this.isTrollMode) {
            const trollIdx = Math.max(0, Math.min(49, Number(this.selectedTrollLevel) || 0));
            const trollNum = trollIdx + 1;
            if (isBossStage || trollNum % 5 === 0) {
                const tier = Math.floor(trollIdx / 10) + 1;
                baseSec = isBossStage ? (100 + (tier - 1) * 12) : (90 + (tier - 1) * 7);
            }
        } else if (this.isAct2Mode) {
            const a2Idx = Math.max(0, Math.min(49, Number(this.selectedAct2Level) || 0));
            const a2Num = 101 + a2Idx;
            if (isBossStage || a2Num % 5 === 0) {
                const a2World = Math.floor(a2Idx / 10) + 1;
                baseSec = isBossStage ? (165 + (a2World - 1) * 10) : (125 + (a2World - 1) * 6);
            }
        } else {
            const idx = Math.max(0, Math.min(99, Number(this.selectedLevel) || 0));
            const lvlNum = idx + 1;
            if (isBossStage || lvlNum % 5 === 0) {
                const world = Math.floor(idx / 10) + 1;
                baseSec = isBossStage ? (95 + (world - 1) * 7) : 100;
            }
        }

        if (baseSec > 0 && this.isAndroidTvMode()) {
            baseSec += 20;
        }
        return baseSec;
    }

    formatTimeMMSS(totalSec) {
        const clamped = Math.max(0, Math.ceil(Number(totalSec) || 0));
        const mins = Math.floor(clamped / 60);
        const secs = clamped % 60;
        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    getPortalQuotaStatus() {
        const cfg = this.portalQuotaConfig;
        if (!cfg || !cfg.enabled) {
            return {
                enabled: false,
                unlocked: true,
                gotEmeralds: 0,
                reqEmeralds: 0,
                gotCrystals: 0,
                reqCrystals: 0,
                gotGold: 0,
                reqGold: 0,
                gotKeys: 0,
                reqKeys: 0,
                gotEnemies: 0,
                reqEnemies: 0,
                gotRelics: 0,
                reqRelics: 0,
                missingEmeralds: 0,
                missingCrystals: 0,
                missingGold: 0,
                missingKeys: 0,
                missingEnemies: 0,
                missingRelics: 0
            };
        }
        const credit = this.quotaResumeCredit || { em: 0, cr: 0, gc: 0, keys: 0, enemies: 0, relics: 0 };
        const mainCollected = (this.coins || []).filter((c) => c.collected && !c.isTrollTeleport && c.y < 900);
        const rawEm = (credit.em || 0) + mainCollected.filter((c) => c.type === "emerald").length;
        const rawCr = (credit.cr || 0) + mainCollected.filter((c) => c.type === "coin" || !c.type).length;
        const rawGc = (credit.gc || 0) + mainCollected.filter((c) => c.type === "gold_coin").length;
        const rawKeys = (credit.keys || 0) + (this.sealKeys || []).filter((k) => k.collected).length;
        const rawEnemies = (credit.enemies || 0) + (this.act2EnemiesDefeated || 0);
        const rawRelics = (credit.relics || 0) + (this.relicChests || []).filter((r) => r.opened).length;

        const gotEmeralds = Math.min(cfg.mainEmeralds || rawEm, rawEm);
        const gotCrystals = Math.min(cfg.mainCrystals || rawCr, rawCr);
        const gotGold = Math.min(cfg.mainGold || rawGc, rawGc);
        const gotKeys = Math.min(cfg.mainKeys || rawKeys, rawKeys);
        const gotEnemies = Math.min(cfg.mainEnemies || rawEnemies, rawEnemies);
        const gotRelics = Math.min(cfg.mainRelics || rawRelics, rawRelics);

        const missingEmeralds = Math.max(0, (cfg.reqEmeralds || 0) - gotEmeralds);
        const missingCrystals = Math.max(0, (cfg.reqCrystals || 0) - gotCrystals);
        const missingGold = Math.max(0, (cfg.reqGold || 0) - gotGold);
        const missingKeys = Math.max(0, (cfg.reqKeys || 0) - gotKeys);
        const missingEnemies = Math.max(0, (cfg.reqEnemies || 0) - gotEnemies);
        const missingRelics = Math.max(0, (cfg.reqRelics || 0) - gotRelics);

        return {
            enabled: true,
            unlocked:
                missingEmeralds === 0 &&
                missingCrystals === 0 &&
                missingGold === 0 &&
                missingKeys === 0 &&
                missingEnemies === 0 &&
                missingRelics === 0,
            gotEmeralds,
            reqEmeralds: cfg.reqEmeralds || 0,
            gotCrystals,
            reqCrystals: cfg.reqCrystals || 0,
            gotGold,
            reqGold: cfg.reqGold || 0,
            gotKeys,
            reqKeys: cfg.reqKeys || 0,
            gotEnemies,
            reqEnemies: cfg.reqEnemies || 0,
            gotRelics,
            reqRelics: cfg.reqRelics || 0,
            missingEmeralds,
            missingCrystals,
            missingGold,
            missingKeys,
            missingEnemies,
            missingRelics
        };
    }

    getPortalMissingSummary() {
        const q = this.getPortalQuotaStatus();
        const cat = (window.MARINEXT_PORTAL_QUOTA_I18N && (window.MARINEXT_PORTAL_QUOTA_I18N[this.lang] || window.MARINEXT_PORTAL_QUOTA_I18N.en)) || {};
        if (!q.enabled || q.unlocked) {
            return {
                badgeLocked: "",
                text: cat.hudOpen || "🌀 KAPI AÇIK ✓",
                shortHud: cat.hudOpen || "🌀 KAPI AÇIK ✓",
                gateTag: ""
            };
        }
        const parts = [];
        if (q.missingKeys > 0) parts.push(String(cat.itemKey || "{n} Mühür Anahtarı (🔑)").replace("{n}", q.missingKeys));
        if (q.missingEmeralds > 0) parts.push(String(cat.itemEmerald || "{n} Antik Zümrüt (❖)").replace("{n}", q.missingEmeralds));
        if (q.missingCrystals > 0) parts.push(String(cat.itemCrystal || "{n} Kristal (◆)").replace("{n}", q.missingCrystals));
        if (q.missingGold > 0) parts.push(String(cat.itemGold || "{n} Altın Coin (✪)").replace("{n}", q.missingGold));
        if (q.missingEnemies > 0) parts.push(String(cat.itemEnemy || "{n} Düşman Temizle (⚔️)").replace("{n}", q.missingEnemies));
        if (q.missingRelics > 0) parts.push(String(cat.itemRelic || "{n} Gizli Sandık (💎)").replace("{n}", q.missingRelics));
        const itemsText = parts.join(cat.conjunction || ", ");
        const hudParts = [];
        if (q.reqKeys > 0) hudParts.push(`🔑 ${Math.min(q.gotKeys, q.reqKeys)}/${q.reqKeys}`);
        if (q.reqEmeralds > 0) hudParts.push(`❖ ${Math.min(q.gotEmeralds, q.reqEmeralds)}/${q.reqEmeralds}`);
        if (q.reqCrystals > 0) hudParts.push(`◆ ${Math.min(q.gotCrystals, q.reqCrystals)}/${q.reqCrystals}`);
        if (q.reqGold > 0) hudParts.push(`✪ ${Math.min(q.gotGold, q.reqGold)}/${q.reqGold}`);
        if (q.reqEnemies > 0) hudParts.push(`⚔️ ${Math.min(q.gotEnemies, q.reqEnemies)}/${q.reqEnemies}`);
        if (q.reqRelics > 0) hudParts.push(`💎 ${Math.min(q.gotRelics, q.reqRelics)}/${q.reqRelics}`);
        return {
            badgeLocked: cat.badgeLocked || "🔒 BİTİRME KAPISI KİLİTLİ",
            text: String(cat.balloonMissing || "Geçmek için {items} daha toplamalısın!").replace("{items}", itemsText),
            shortHud: `🔒 ${hudParts.join(" • ")}`,
            gateTag: cat.gateLockedLabel || "🔒 KİLİTLİ"
        };
    }

    recordEnemyDefeated(en) {
        if (!en || en._countedInQuota || en.isSubMissionEnemy || en.isSplitChild) return;
        en._countedInQuota = true;
        this.act2EnemiesDefeated = (this.act2EnemiesDefeated || 0) + 1;
        this.checkPortalQuotaUnlockNotify();
        this.updateHUD();
    }

    checkPortalQuotaUnlockNotify() {
        if (this.portalQuotaUnlockedNotified || !this.portalQuotaConfig || !this.portalQuotaConfig.enabled) return;
        const qNow = this.getPortalQuotaStatus();
        if (!qNow.unlocked) return;
        this.portalQuotaUnlockedNotified = true;
        const cat = (window.MARINEXT_PORTAL_QUOTA_I18N && (window.MARINEXT_PORTAL_QUOTA_I18N[this.lang] || window.MARINEXT_PORTAL_QUOTA_I18N.en)) || {};
        window.sfx.checkpoint();
        if (this.portal) {
            this.spawnParticles(this.portal.x + 28, this.portal.y + 43, 28, "#06d6a0", 5.2);
        }
        if (this.player) {
            this.floatingTexts.push(
                new window.FloatingText(
                    this.player.x + 16,
                    this.player.y - 24,
                    cat.toastUnlocked || "🌀 BİTİRME KAPISI AÇILDI! GEÇEBİLİRSİN!",
                    "#06d6a0"
                )
            );
        }
        if (window.MarinextAnalytics) {
            const analyticsLevel = this.isAct2Mode
                ? (101 + (Number(this.selectedAct2Level) || 0))
                : ((Number(this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) || 0) + 1);
            window.MarinextAnalytics.logEvent("portal_quota_unlocked", {
                level: analyticsLevel,
                is_act2: Boolean(this.isAct2Mode),
                is_troll: Boolean(this.isTrollMode)
            });
        }
    }

    enterSubChamber() {
        if (!this.subChamber || !this.player) return;
        const sc = this.subChamber;
        if (sc.rideState === "descending" || sc.rideState === "ascending") return;
        const startBox = sc.pipeIn;
        if (sc.visited && window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("elevator_reuse", {
                direction: "down",
                cabin: "pipeIn",
                level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1),
                is_troll: Boolean(this.isTrollMode),
                is_act2: Boolean(this.isAct2Mode)
            });
        }
        sc.activeEntryCabin = "pipeIn";
        sc.rideState = "descending";
        sc.rideProgress = 0;
        sc.rideStartCamX = this.camera.x || 0;
        sc.rideStartCamY = this.camera.y !== undefined ? this.camera.y : this.getDefaultMainCameraY();
        sc.cooldown = 35;
        sc.exitHoldTimer = 0;
        sc.cabinX = startBox.x;
        sc.cabinY = startBox.y;
        sc.prevCabinX = sc.cabinX;
        sc.prevCabinY = sc.cabinY;
        sc.doorOpen = 1;
        this.player.x = sc.cabinX + (startBox.w - this.player.w) / 2;
        this.player.y = sc.cabinY + startBox.h - this.player.h - 10;
        this.player.prevX = this.player.x;
        this.player.prevY = this.player.y;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.onGround = true;
        this.player.invulnTimer = Math.max(this.player.invulnTimer || 0, 125);
        window.sfx.teleport();
        this.shakeScreen(4);
        this.spawnParticles(sc.cabinX + 31, sc.cabinY + 36, 22, "#00f2fe", 4.5);
        this.floatingTexts.push(
            new window.FloatingText(
                sc.cabinX + 31,
                sc.cabinY - 18,
                "🛗 ASANSÖR KABİNİ ALT BÖLÜME İNİYOR... ▼",
                "#00f2fe"
            )
        );
        this.updateHUD();
    }

    exitSubChamber() {
        if (!this.subChamber || !this.player) return;
        const sc = this.subChamber;
        if (sc.rideState === "descending" || sc.rideState === "ascending") return;
        const startBox = sc.pipeOut;
        if (sc.visited && window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("elevator_reuse", {
                direction: "up",
                cabin: "pipeOut",
                level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1),
                is_troll: Boolean(this.isTrollMode),
                is_act2: Boolean(this.isAct2Mode)
            });
        }
        sc.activeExitCabin = "pipeOut";
        sc.rideState = "ascending";
        sc.rideProgress = 0;
        sc.rideStartCamX = this.camera.x || 0;
        sc.rideStartCamY = this.camera.y !== undefined ? this.camera.y : this.getDefaultSubCameraY(sc);
        sc.cooldown = 45;
        sc.cabinX = startBox.x;
        sc.cabinY = startBox.y;
        sc.prevCabinX = sc.cabinX;
        sc.prevCabinY = sc.cabinY;
        sc.doorOpen = 1;
        this.player.x = sc.cabinX + (startBox.w - this.player.w) / 2;
        this.player.y = sc.cabinY + startBox.h - this.player.h - 10;
        this.player.prevX = this.player.x;
        this.player.prevY = this.player.y;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.onGround = true;
        this.player.invulnTimer = Math.max(this.player.invulnTimer || 0, 125);
        window.sfx.teleport();
        this.shakeScreen(4);
        this.spawnParticles(sc.cabinX + 31, sc.cabinY + 36, 22, "#06d6a0", 4.5);
        this.floatingTexts.push(
            new window.FloatingText(
                sc.cabinX + 31,
                sc.cabinY - 18,
                "🛗 ÇIKIŞ ASANSÖRÜ ANA BÖLÜME ÇIKIYOR... ▲",
                "#06d6a0"
            )
        );
        this.updateHUD();
    }

    updateSubElevatorRide() {
        if (!this.subChamber || !this.player) return false;
        const sc = this.subChamber;
        if (sc.rideState !== "descending" && sc.rideState !== "ascending") return false;

        sc.prevCabinX = sc.cabinX;
        sc.prevCabinY = sc.cabinY;
        sc.rideProgress = Math.min(1, (sc.rideProgress || 0) + (1 / 92));
        const p = sc.rideProgress;

        const isDown = sc.rideState === "descending";
        const startBox = isDown ? sc.pipeIn : sc.pipeOut;
        const endBox = isDown ? sc.pipeArrival : sc.pipeReturn;

        if (p < 0.12) {
            // Phase 1: Doors slide shut around the player
            sc.doorOpen = Math.max(0, 1 - (p / 0.12));
            sc.cabinX = startBox.x;
            sc.cabinY = startBox.y;
        } else if (p < 0.88) {
            // Phase 2: Elevator Cabin glides visibly along the vertical shaft
            sc.doorOpen = 0;
            const travelT = (p - 0.12) / 0.76;
            const smoothT = 0.5 - 0.5 * Math.cos(travelT * Math.PI);
            sc.cabinX = startBox.x + (endBox.x - startBox.x) * smoothT;
            sc.cabinY = startBox.y + (endBox.y - startBox.y) * smoothT;

            if (this.levelTick % 3 === 0) {
                const sparkColor = isDown ? "#00f2fe" : "#06d6a0";
                this.spawnParticles(sc.cabinX + 6, sc.cabinY + 36, 1, sparkColor, 2.2);
                this.spawnParticles(sc.cabinX + startBox.w - 6, sc.cabinY + 36, 1, "#ffd166", 2.2);
            }
        } else {
            // Phase 3: Cabin docks at destination & doors slide open
            sc.doorOpen = Math.min(1, (p - 0.88) / 0.12);
            sc.cabinX = endBox.x;
            sc.cabinY = endBox.y;
        }

        // Keep player standing securely inside the moving Elevator Cabin
        this.player.x = sc.cabinX + (startBox.w - this.player.w) / 2;
        this.player.y = sc.cabinY + startBox.h - this.player.h - 10;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.onGround = true;
        this.player.invulnTimer = Math.max(this.player.invulnTimer || 0, 45);

        if (p >= 1) {
            sc.rideState = "idle";
            sc.rideProgress = 0;
            sc.rideStartCamX = undefined;
            sc.rideStartCamY = undefined;
            sc.doorOpen = 1;
            sc.needsExitCabin = true;
            sc.cooldown = 45;
            const arrViewW = this.viewW || 1280;
            if (isDown) {
                this.inSubChamber = true;
                this.player.x = sc.spawnX;
                this.player.y = sc.spawnY;
                this.player.vx = 1.6;
                this.player.prevX = this.player.x;
                this.player.prevY = this.player.y;
                this.player.vy = 0;
                this.player.invulnTimer = 70;
                const subMaxCamX = Math.max(sc.x, sc.x + sc.w - arrViewW);
                this.camera.x = Math.max(sc.x, Math.min(subMaxCamX, sc.spawnX - arrViewW * 0.35));
                this.camera.y = this.getDefaultSubCameraY(sc);
                this.camera.prevX = this.camera.x;
                this.camera.prevY = this.camera.y;
                window.sfx.checkpoint();
                this.shakeScreen(5);
                this.spawnParticles(this.player.x + 16, this.player.y + 20, 24, "#10b981", 4.8);
                this.floatingTexts.push(
                    new window.FloatingText(
                        this.player.x + 20,
                        this.player.y - 18,
                        "🟢 ALT PLATFORM GÖREV SAHNESİ! GÖREVİ TAMAMLA & ÇIK!",
                        "#10b981"
                    )
                );
            } else {
                this.inSubChamber = false;
                sc.visited = true;
                this.player.x = sc.exitToMainX;
                this.player.y = sc.exitToMainY;
                this.player.vx = 2.0;
                this.player.prevX = this.player.x;
                this.player.prevY = this.player.y;
                this.player.vy = -3.0;
                this.player.onGround = false;
                this.player.jumpsLeft = this.player.maxJumps;
                this.player.invulnTimer = 85;
                this.camera.x = Math.max(0, this.player.x - arrViewW * 0.35);
                this.camera.y = this.getDefaultMainCameraY();
                this.camera.prevX = this.camera.x;
                this.camera.prevY = this.camera.y;
                window.sfx.checkpoint();
                this.shakeScreen(5);
                this.spawnParticles(this.player.x + 16, this.player.y + 24, 26, "#06d6a0", 5.0);
                this.floatingTexts.push(
                    new window.FloatingText(
                        this.player.x + 16,
                        this.player.y - 18,
                        "🚀 ANA BÖLÜME ÇIKTIN! DEVAM ET!",
                        "#06d6a0"
                    )
                );
            }
            this.updateHUD();
        }
        return true;
    }

    recordSubMissionProgress(x, y) {
        if (!this.subChamber) return;
        this.subChamber.progress = Math.min(this.subChamber.goal, (this.subChamber.progress || 0) + 1);
        if (!this.subChamber.completed && this.subChamber.progress >= this.subChamber.goal) {
            this.subChamber.completed = true;
            this.unlockAchievement("ach_sub_master");
            this.addGoldCoins(20);
            this.addEmeralds(3, true);
            this.addCrystals(25);
            this.score += 1500;
            if (this.player) {
                this.player.hasShield = true;
                this.player.hasFire = true;
                if (this.player.hp < this.player.maxHp) {
                    this.player.hp = Math.min(this.player.maxHp, this.player.hp + 1);
                }
            }
            window.sfx.emerald();
            this.shakeScreen(9);
            this.spawnParticles(x, y, 32, "#ffd166", 6.0);
            this.spawnParticles(x, y, 22, "#10b981", 5.2);
            this.floatingTexts.push(
                new window.FloatingText(
                    x,
                    y - 22,
                    "🎉 ALT BÖLÜM GÖREVİ TAMAMLANDI! (+20✪ +3❖ +25◆ +🛡 +🔥 +♥)",
                    "#ffd166"
                )
            );
        } else {
            this.floatingTexts.push(
                new window.FloatingText(
                    x,
                    y - 14,
                    `★ ALT GÖREV (${this.subChamber.progress}/${this.subChamber.goal}) • +3✪ +5◆!`,
                    "#ffd166"
                )
            );
        }
        this.updateHUD();
    }

    handlePlayerDeath(reason = null) {
        this.resetInputs();
        if (this.subChamber) {
            this.subChamber.rideState = "idle";
            this.subChamber.rideProgress = 0;
            this.subChamber.doorOpen = 1;
        }
        const deathUpgrades = this.getPlayerUpgrades();
        if (deathUpgrades.phoenixAutoRevive && this.hasVipPass() && !this.phoenixAutoReviveUsedInLevel) {
            this.phoenixAutoReviveUsedInLevel = true;
            this._lastFailReason = null;
            this.inSubChamber = false;
            if (window.sfx && typeof window.sfx.powerUpCollect === "function") window.sfx.powerUpCollect();

            let safeX = Math.max((this.camera && this.camera.x ? this.camera.x + 80 : 80), this.player.x);
            let safeY = 220;
            if (this.solids && this.solids.length > 0) {
                const walkable = this.solids.filter((s) => s.type !== "wall" && !s.isTrollTrapFloor && s.y <= 12.5 * window.TILE_SIZE);
                let best = walkable[0];
                let bestDist = Infinity;
                for (const s of walkable) {
                    const cx = s.x + s.w / 2;
                    const dist = Math.abs(this.player.x - cx);
                    if (dist < bestDist) {
                        bestDist = dist;
                        best = s;
                    }
                }
                if (best) {
                    safeX = Math.max(best.x + 24, Math.min(best.x + best.w - 48, this.player.x));
                    safeY = best.y - this.player.h - 6;
                } else if (this.activeCheckpoint) {
                    safeX = this.activeCheckpoint.x;
                    safeY = this.activeCheckpoint.y - 12;
                }
            } else if (this.activeCheckpoint) {
                safeX = this.activeCheckpoint.x;
                safeY = this.activeCheckpoint.y - 12;
            }

            this.player.x = safeX;
            this.player.y = safeY;
            this.player.prevX = safeX;
            this.player.prevY = safeY;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.hp = this.player.maxHp;
            this.player.hasShield = true;
            this.player.hasFire = true;
            this.player.invulnTimer = 180;
            this.player.inReverseGravity = false;
            this.player.isGroundSlamming = false;
            this.player.dashTimer = 0;
            if (this.chaseWall) this.chaseWall.x = Math.min(this.chaseWall.x, Math.max(this.chaseWall.startX || -240, this.player.x - 420));
            if (this.risingHazard) this.risingHazard.y = Math.max(this.risingHazard.y, this.player.y + 220);
            const phCamY = this.getDefaultMainCameraY();
            this.camera.y = phCamY;
            this.camera.prevY = phCamY;
            this.pendingTrollDeathTimer = 0;
            this.uraniumBombs = [];

            if (this.enemies && this.enemies.length > 0) {
                for (const en of this.enemies) {
                    if (!en.isBoss && Math.hypot(en.x - safeX, en.y - safeY) < 150) {
                        en.dead = true;
                        this.recordEnemyDefeated(en);
                        this.spawnParticles(en.x + (en.w || 24) / 2, en.y + (en.h || 24) / 2, 10, "#ff9e00", 4);
                    }
                }
            }

            this.spawnParticles(safeX + 16, safeY + 20, 28, "#ff5400", 6);
            this.spawnParticles(safeX + 16, safeY + 20, 20, "#ffd166", 5);
            const phoenixMsg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastPhoenixRevive"))
                || "🔥 ANKA KÜLLERİNDEN DOĞDU! (+3 ♥ + 🛡)";
            this.floatingTexts.push(new window.FloatingText(safeX + 16, safeY - 18, phoenixMsg, "#ffd166"));
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("phoenix_auto_revive", {
                    level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1),
                    is_troll: Boolean(this.isTrollMode),
                    is_act2: Boolean(this.isAct2Mode)
                });
            }
            this.updateHUD();
            return;
        }
        if (this.activeCheckpoint && !this.activeCheckpoint.freeReviveUsed) {
            this.activeCheckpoint.freeReviveUsed = true;
            this.checkpointFreeReviveUsed = true;
            this._lastFailReason = null;
            if (this.savedCheckpoint) {
                this.savedCheckpoint.freeReviveUsed = true;
                this.saveProgress(true);
            }
            this.inSubChamber = false;
            window.sfx.checkpoint();
            const upgrades = this.getPlayerUpgrades();
            this.player.x = this.activeCheckpoint.x;
            this.player.y = this.activeCheckpoint.y - 10;
            this.player.prevX = this.player.x;
            this.player.prevY = this.player.y;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.hp = this.player.maxHp;
            this.player.invulnTimer = 90;
            this.player.inReverseGravity = false;
            this.player.isGroundSlamming = false;
            this.player.dashTimer = 0;
            if (this.chaseWall) this.chaseWall.x = Math.min(this.chaseWall.x, Math.max(this.chaseWall.startX || -240, this.player.x - 420));
            if (this.risingHazard) this.risingHazard.y = Math.max(this.risingHazard.y, this.player.y + 220);
            const cpCamY = this.getDefaultMainCameraY();
            this.camera.y = cpCamY;
            this.camera.prevY = cpCamY;
            if (upgrades.startShield) this.player.hasShield = true;
            if (upgrades.startFire) this.player.hasFire = true;
            this.spawnParticles(this.player.x + 16, this.player.y + 20, 28, "#06d6a0", 5);
            const tUiCp = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
            this.floatingTexts.push(new window.FloatingText(
                this.player.x + 16,
                this.player.y - 15,
                tUiCp("toastCheckpointFreeRevive") || "🚩 Kayıt Noktasından Ücretsiz Dirildin (1/1)!",
                "#06d6a0"
            ));
            this.updateHUD();
            return;
        }
        if (reason) {
            this._lastFailReason = reason;
        } else if (!this._lastFailReason) {
            this._lastFailReason = "hazard_or_enemy";
        }
        this.triggerGameOver();
    }

    showMapScreen() {
        this.pendingBossPowerUp = null;
        if (this._pendingVipExpiryFinalize) {
            this.finalizePendingVipExpiry();
        } else if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
            this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
        }
        this.cancelRatePromptTimer();
        this._pausedByRateModal = false;
        this.clearAdPauseState();
        this.resetInputs();
        const wasInSub = Boolean(this.inSubChamber);
        const curProgressPct = this.getCurrentLevelProgressPct();
        this.inSubChamber = false;
        if (this.subChamber) {
            this.subChamber.rideState = "idle";
            this.subChamber.rideProgress = 0;
        }
        if (this.state === "paused" || this.state === "playing") {
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("level_abandon", {
                    level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1),
                    is_troll: this.isTrollMode,
                    is_act2: Boolean(this.isAct2Mode),
                    in_sub_chamber: wasInSub ? "1" : "0",
                    progress_pct: curProgressPct,
                    scenario_type: (this.levelInfo && this.levelInfo.scenarioType) || "campaign",
                    elapsed_sec: Math.max(0, Math.round((Date.now() - (this._levelAttemptStartMs || Date.now())) / 1000)),
                    fail_count: this.levelFailStreak || 0
                });
            }
        }
        this.stopAct2CelebrationAnim();
        this._pendingLevel100VictoryModal = false;
        this._studioReturnModalState = null;
        this._victoryEpoch = (this._victoryEpoch || 0) + 1;
        this.state = "map";
        this.invalidateHudCache();
        this._mapBgDirty = true;
        this._lastFrozenDrawKey = "";
        this._bgSkyGradKey = "";
        window.sfx.stopBGM();
        const act2BannerMap = document.getElementById("modal-act2-banner");
        if (act2BannerMap) act2BannerMap.classList.add("hidden");
        document.getElementById("hud").classList.add("hidden");
        document.getElementById("touch-controls").classList.add("hidden");
        this.updateGuideToggleUI();
        const mapFpsEl = document.getElementById("map-fps");
        if (mapFpsEl) {
            const displayFps = this._measuredFps || this.getNumericTargetFps() || 60;
            mapFpsEl.textContent = `⚡ ${displayFps} FPS`;
        }
        document.getElementById("screen-modal").classList.add("hidden");
        document.getElementById("screen-map").classList.remove("hidden");
        this.finalizePendingVipExpiry();
        if (!this.isTrollMode) {
            if (this._pendingResumeAfterVictoryMode === "act2" && Number.isFinite(this._pendingResumeAct2Level)) {
                this.isAct2Mode = true;
                this.selectedAct2Level = this._pendingResumeAct2Level;
            } else if (this._pendingResumeAfterVictoryMode === "campaign" && Number.isFinite(this._pendingResumeCampLevel)) {
                this.isAct2Mode = false;
                this.selectedLevel = this._pendingResumeCampLevel;
            }
            this._pendingResumeAfterVictoryMode = "";
            if (this.selectedWorldFilter !== -1) {
                this.selectedWorldFilter = this.isAct2Mode
                    ? (10 + Math.floor((this.selectedAct2Level || 0) / 10))
                    : Math.floor((this.selectedLevel || 0) / 10);
                this.selectedAct2WorldFilter = Math.floor((this.selectedAct2Level || 0) / 10);
            }
            this.saveProgress(false);
        }
        this.buildWorldFilterTabs();
        this.updateMapUI();
        this.updateVipEntryButtonsUI();

        // Check First-Run Privacy & Terms Consent
        const openedConsent = this.maybeShowFirstRunConsent();
        if (this._pendingUpdateCheck && !openedConsent && !this.isTrollMode && !this._updateModalDismissedThisSession) {
            const expEl = document.getElementById("screen-vip-expired");
            const expClosed = !expEl || expEl.classList.contains("hidden");
            if (expClosed) {
                this._pendingUpdateCheck = false;
                setTimeout(() => this.checkAppUpdateOnStartup({ force: false, fromResume: true }), 260);
            }
        }

        if (this.isTrollMode) {
            this.buildTrollTierFilterTabs();
            this.updateTrollMapUI();
            const trollEl = document.getElementById("screen-troll");
            if (trollEl) trollEl.classList.remove("hidden");
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
    }

    syncModalTvPadCtaUI(mode) {
        const box = document.getElementById("modal-tv-pad-cta");
        if (!box) return;
        const effectiveMode = mode || (this.state === "victory"
            ? "victory"
            : (this.state === "paused" ? "pause" : (this._isTimeExpiredModal ? "time_expired" : "gameover")));
        const canPromote = Boolean(
            effectiveMode !== "pause" &&
            (effectiveMode === "gameover" || effectiveMode === "time_expired" || effectiveMode === "victory") &&
            window.MarinextTV &&
            typeof window.MarinextTV.shouldPromotePhonePad === "function" &&
            window.MarinextTV.shouldPromotePhonePad()
        );
        if (!canPromote) {
            box.classList.add("hidden");
            return;
        }
        const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
        const tipEl = document.getElementById("modal-tv-pad-cta-tip");
        const btnEl = document.getElementById("btn-modal-tv-pad");
        if (tipEl) {
            const tipKey = effectiveMode === "victory" ? "modalTvPadTipVictory" : "modalTvPadTipFail";
            const fallbackTip = effectiveMode === "victory"
                ? "📱 Bir sonraki zorlu bölüm için telefonunu kablosuz oyun koluna dönüştürmek ister misin?"
                : "📱 Daha akıcı zıplama ve duvar tırmanışı için telefonunu kablosuz oyun koluna dönüştür!";
            tipEl.textContent = bt(tipKey) || fallbackTip;
        }
        if (btnEl) {
            btnEl.textContent = bt("modalTvPadBtn") || "📱 TELEFON KUMANDASI İLE OYNA (QR)";
        }
        box.classList.remove("hidden");
        const modalEl = document.getElementById("screen-modal");
        if (modalEl && !modalEl.classList.contains("hidden") && this._lastTvPadCtaLoggedEpoch !== this._modalOpenEpoch) {
            this._lastTvPadCtaLoggedEpoch = this._modalOpenEpoch;
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("tv_pad_cta_shown", { mode: effectiveMode });
            }
        }
    }

    pauseGame() {
        this.resetInputs();
        this.state = "paused";
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const modal = document.getElementById("screen-modal");
        document.getElementById("modal-title").textContent = d.pauseTitle;
        document.getElementById("modal-subtitle").textContent = d.pauseSub;
        document.getElementById("modal-stats").classList.add("hidden");
        document.getElementById("btn-resume").classList.remove("hidden");
        const pauseAct2Banner = document.getElementById("modal-act2-banner");
        if (pauseAct2Banner) pauseAct2Banner.classList.add("hidden");
        const pauseCoachBox = document.getElementById("gameover-coach-box");
        if (pauseCoachBox) pauseCoachBox.classList.add("hidden");
        const pauseNextBtn = document.getElementById("btn-next-level");
        if (pauseNextBtn) {
            pauseNextBtn.classList.remove("btn-next-act2-cta");
            pauseNextBtn.classList.add("hidden");
        }
        const revBtn = document.getElementById("btn-ad-revive");
        if (revBtn) revBtn.classList.add("hidden");
        const timeExtBtn = document.getElementById("btn-ad-time-ext");
        if (timeExtBtn) timeExtBtn.classList.add("hidden");
        this._isTimeExpiredModal = false;
        const dblBtn = document.getElementById("btn-ad-double");
        if (dblBtn) dblBtn.classList.add("hidden");
        const vipRevBtn = document.getElementById("btn-gameover-vip-revive");
        if (vipRevBtn) vipRevBtn.classList.add("hidden");
        const vipDblBtn = document.getElementById("btn-victory-vip-double");
        if (vipDblBtn) vipDblBtn.classList.add("hidden");
        const bossPowBtn = document.getElementById("btn-ad-boss-powerup");
        if (bossPowBtn) bossPowBtn.classList.add("hidden");
        const webInstallCard = document.getElementById("web-play-install-card");
        if (webInstallCard) webInstallCard.classList.add("hidden");
        const vipNudge = document.getElementById("btn-modal-vip-nudge");
        if (vipNudge) vipNudge.classList.add("hidden");

        modal.classList.remove("hidden");
        this.syncModalTvPadCtaUI("pause");
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(35);
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
    }

    resumeGame() {
        this.clearAdPauseState();
        this.resetInputs();
        document.getElementById("screen-modal").classList.add("hidden");
        this.state = "playing";
        this._lastFrozenDrawKey = "";
        this.accumulator = 0;
        const now = performance.now();
        this.lastTime = now;
        this.fpsFrames = 0;
        this.fpsLastCheck = now;
        this._fpsWarmupUntil = now + 400;
        this._perfLowSamples = 0;
        this._perfTierLowSamples = 0;
        if (window.MarinextTV && typeof window.MarinextTV.ensurePollActive === "function") {
            window.MarinextTV.ensurePollActive();
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
    }

    triggerGameOver() {
        this.clearAdPauseState();
        this.resetInputs();
        if (window.MarinextTV && typeof window.MarinextTV.armMenuInputGuard === "function") {
            window.MarinextTV.armMenuInputGuard(480);
        }
        this._studioReturnModalState = null;
        this._isTimeExpiredModal = false;
        this._victoryEpoch = (this._victoryEpoch || 0) + 1;
        this._modalOpenEpoch = (this._modalOpenEpoch || 0) + 1;
        this.state = "gameover";
        this.finalizePendingVipExpiry();
        const failKey = this.isAct2Mode
            ? `a2_${this.selectedAct2Level}`
            : `${this.isTrollMode ? "t" : "c"}_${this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel}`;
        this.levelFailStreak = (this.levelFailStreakKey === failKey) ? (this.levelFailStreak + 1) : 1;
        this.levelFailStreakKey = failKey;
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent('level_fail', {
                level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1),
                is_troll: this.isTrollMode,
                is_act2: Boolean(this.isAct2Mode),
                in_sub_chamber: this.inSubChamber ? "1" : "0",
                progress_pct: this.getCurrentLevelProgressPct(),
                scenario_type: (this.levelInfo && this.levelInfo.scenarioType) || "campaign",
                score: this.score || 0,
                fail_reason: this._lastFailReason || "hazard_or_enemy",
                fail_count: this.levelFailStreak,
                measured_fps: Math.max(1, Math.round(this._measuredFps || this.currentFps || 60))
            });
        }
        window.sfx.hurt();
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;

        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const modal = document.getElementById("screen-modal");
        document.getElementById("modal-title").textContent = d.gameOverTitle;
        const repeatTip = (this.levelFailStreak >= 2 && !this.hasVipPass())
            ? ` — ${bt("gameOverRepeatTip") || "💡 İpucu: Kalkan/Hız güçlendirmesi veya VIP MK-II (Otomatik Dirilme + Süper Mıknatıs) ile çok daha rahat geçebilirsin!"}`
            : "";
        document.getElementById("modal-subtitle").textContent = `${d.gameOverSub || ""}${repeatTip}`;

        // Contextual Ability Coach when failing >= 2 times with an unlocked inactive upgrade
        const coachBox = document.getElementById("gameover-coach-box");
        const coachTextEl = document.getElementById("gameover-coach-text");
        const coachBtnEl = document.getElementById("btn-coach-activate");
        this._pendingCoachUpgradeId = null;
        if (coachBox) {
            let coachUpgrade = null;
            if (this.levelFailStreak >= 2) {
                const coachPriority = ["startShield", "heart1", "speedBoots", "tripleJump", "startFire", "vip_phoenix_core", "vip_quantum_core"];
                for (const uid of coachPriority) {
                    const rawU = SHOP_CATALOG.find((u) => u.id === uid);
                    if (!rawU) continue;
                    const available = rawU.vipOnly ? this.hasVipPass() : (Array.isArray(this.ownedItems) && this.ownedItems.includes(uid));
                    if (available && !this.isUpgradeActive(uid)) {
                        coachUpgrade = rawU;
                        break;
                    }
                }
            }
            if (coachUpgrade) {
                const tUi = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
                const locU = window.getLocalizedShopItem ? window.getLocalizedShopItem(coachUpgrade, this.lang) : coachUpgrade;
                this._pendingCoachUpgradeId = coachUpgrade.id;
                if (coachTextEl) {
                    coachTextEl.textContent = tUi("coachSuggestText", { item: `${locU.icon || "⚡"} ${locU.title}` })
                        || `💡 İpucu: Sahip olduğun "${locU.icon || "⚡"} ${locU.title}" güçlendirmesi şu an kapalı! Açarak çok daha rahat geçebilirsin.`;
                }
                if (coachBtnEl) {
                    coachBtnEl.textContent = tUi("coachActivateBtn") || "⚡ ŞİMDİ AKTİF ET";
                }
                coachBox.classList.remove("hidden");
            } else {
                coachBox.classList.add("hidden");
            }
        }
        document.getElementById("modal-stats").classList.remove("hidden");
        document.getElementById("stat-emeralds").textContent = `${this.collectedEmeralds}/${this.totalLevelEmeralds}`;
        document.getElementById("stat-coins").textContent = this.collectedCoins;
        document.getElementById("stat-score").textContent = this.score;
        document.getElementById("btn-resume").classList.add("hidden");
        const goAct2Banner = document.getElementById("modal-act2-banner");
        if (goAct2Banner) goAct2Banner.classList.add("hidden");
        const goNextBtn = document.getElementById("btn-next-level");
        if (goNextBtn) {
            goNextBtn.classList.remove("btn-next-act2-cta");
            goNextBtn.classList.add("hidden");
        }
        const dblBtn = document.getElementById("btn-ad-double");
        if (dblBtn) dblBtn.classList.add("hidden");
        const vipDblBtn = document.getElementById("btn-victory-vip-double");
        if (vipDblBtn) vipDblBtn.classList.add("hidden");
        const maxRevives = this.isTrollMode ? 1 : 2;
        const curRevives = Number(this.reviveCountInLevel) || 0;
        const timeExtBtn = document.getElementById("btn-ad-time-ext");
        if (timeExtBtn) timeExtBtn.classList.add("hidden");
        const revBtn = document.getElementById("btn-ad-revive");
        const isTv = this.isAndroidTvMode();
        if (revBtn) {
            revBtn.disabled = false;
            revBtn.style.opacity = "1";
            const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
            if (curRevives < maxRevives) {
                if (this.hasVipPass()) {
                    revBtn.textContent = isTv
                        ? (bt("tvBtnVipInstantRevive") || "⚡ VIP ANINDA CANLAN (+3 ♥ + 🛡)")
                        : (bt("btnVipInstantRevive") || "⚡ VIP ANINDA CANLAN (REKLAMSIZ • +3 ♥ + 🛡)");
                    revBtn.classList.remove("hidden", "tv-hide-ad-btn");
                } else {
                    const btnKey = curRevives === 0 ? "btnReviveAd1" : "btnReviveAd2";
                    const fallbackText = curRevives === 0
                        ? "❤️ Kaldığın Yerden Canlan & Reklam İzle (1/2) (+3 ♥ + 🛡)"
                        : "❤️ Kaldığın Yerden Canlan (Son Şans) & Reklam İzle (2/2) (+3 ♥ + 🛡)";
                    revBtn.textContent = t(btnKey, { cur: curRevives + 1, max: maxRevives }) || fallbackText;
                    revBtn.classList.remove("hidden");
                    revBtn.classList.toggle("tv-hide-ad-btn", isTv);
                    this.preloadRewardedAd();
                }
            } else {
                revBtn.classList.add("hidden");
            }
        }
        const vipRevBtn = document.getElementById("btn-gameover-vip-revive");
        if (vipRevBtn) {
            vipRevBtn.textContent = isTv
                ? (bt("tvBtnGameOverVipRevive") || "👑 TV + MOBİL VIP OL • ANINDA CANLAN (+4 KAHRAMAN & MK-II)")
                : (bt("btnGameOverVipRevive") || "👑 VIP OL • REKLAMSIZ ANINDA CANLAN (+4 KAHRAMAN & MK-II)");
            vipRevBtn.classList.toggle("hidden", this.hasVipPass() || curRevives >= maxRevives);
        }
        const vipNudge = document.getElementById("btn-modal-vip-nudge");
        if (vipNudge) {
            vipNudge.textContent = isTv
                ? (bt("tvModalVipNudge") || "📺 TV Tam Sürüm & TV + Mobil Ömür Boyu VIP Seçenekleri")
                : (bt("modalVipNudge") || "🛡️ Reklamsız oyna • VIP ve Ömür Boyu seçenekler");
            vipNudge.classList.toggle("hidden", isTv ? this.hasVipPass() : this.hasNoForcedAds());
        }
        const bossPowBtnGo = document.getElementById("btn-ad-boss-powerup");
        if (bossPowBtnGo) {
            const isBossGo = Boolean(this.boss) || Boolean(this.levelInfo && this.levelInfo.isBossLevel);
            const showBossBoost = isBossGo && (this.levelFailStreak >= 2) && (!isTv || this.hasVipPass());
            if (showBossBoost) {
                const tUiGo = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                bossPowBtnGo.textContent = this.hasVipPass()
                    ? (bt("btnVipBossPowerup") || "⚡ VIP BOSS GÜÇLENDİRME İLE TEKRAR DENE (+1 ♥ + 🛡 + %20 Hasar)")
                    : (tUiGo("btnAdBossPowerup") || "⚔️ BOSS GÜÇLENDİRME İLE TEKRAR DENE (+1 ♥ + 🛡 + %20 Hasar • Reklam)");
                bossPowBtnGo.disabled = false;
                bossPowBtnGo.style.opacity = "1";
                bossPowBtnGo.classList.remove("hidden", "tv-hide-ad-btn");
            } else {
                bossPowBtnGo.classList.add("hidden");
            }
        }
        const webCardGo = document.getElementById("web-play-install-card");
        if (webCardGo) webCardGo.classList.add("hidden");

        modal.classList.remove("hidden");
        this.syncModalTvPadCtaUI("gameover");
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(35);
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
    }

    triggerTimeExpired() {
        this.clearAdPauseState();
        this.resetInputs();
        if (window.MarinextTV && typeof window.MarinextTV.armMenuInputGuard === "function") {
            window.MarinextTV.armMenuInputGuard(480);
        }
        this._studioReturnModalState = null;
        this._victoryEpoch = (this._victoryEpoch || 0) + 1;
        this._modalOpenEpoch = (this._modalOpenEpoch || 0) + 1;
        this._isTimeExpiredModal = true;
        this._lastFailReason = "time_expired";
        this.state = "gameover";
        this.finalizePendingVipExpiry();
        const failKey = this.isAct2Mode
            ? `a2_${this.selectedAct2Level}`
            : `${this.isTrollMode ? "t" : "c"}_${this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel}`;
        this.levelFailStreak = (this.levelFailStreakKey === failKey) ? (this.levelFailStreak + 1) : 1;
        this.levelFailStreakKey = failKey;

        if (window.MarinextAnalytics) {
            const expLevel = this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1);
            const inSubStr = this.inSubChamber ? "1" : "0";
            const progPct = this.getCurrentLevelProgressPct();
            window.MarinextAnalytics.logEvent("time_expired", {
                level: expLevel,
                is_troll: Boolean(this.isTrollMode),
                is_act2: Boolean(this.isAct2Mode),
                in_sub_chamber: inSubStr,
                progress_pct: progPct,
                extensions_used: this.timeExtensionsUsed || 0
            });
            window.MarinextAnalytics.logEvent("level_fail", {
                level: expLevel,
                is_troll: Boolean(this.isTrollMode),
                is_act2: Boolean(this.isAct2Mode),
                in_sub_chamber: inSubStr,
                progress_pct: progPct,
                scenario_type: (this.levelInfo && this.levelInfo.scenarioType) || "campaign",
                score: this.score || 0,
                fail_reason: "time_expired",
                fail_count: this.levelFailStreak,
                measured_fps: Math.max(1, Math.round(this._measuredFps || this.currentFps || 60))
            });
        }
        window.sfx.hurt();

        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const modal = document.getElementById("screen-modal");
        document.getElementById("modal-title").textContent = t("timeExpiredTitle") || "⏰ SÜRE DOLDU!";
        document.getElementById("modal-subtitle").textContent = t("timeExpiredSub") || "Süre bitti! Ek süre alarak kaldığın yerden devam edebilirsin.";

        const coachBox = document.getElementById("gameover-coach-box");
        if (coachBox) coachBox.classList.add("hidden");
        const act2Banner = document.getElementById("modal-act2-banner");
        if (act2Banner) act2Banner.classList.add("hidden");
        document.getElementById("modal-stats").classList.remove("hidden");
        document.getElementById("stat-emeralds").textContent = `${this.collectedEmeralds}/${this.totalLevelEmeralds}`;
        document.getElementById("stat-coins").textContent = this.collectedCoins;
        document.getElementById("stat-score").textContent = this.score;

        const hideIds = ["btn-resume", "btn-next-level", "btn-ad-revive", "btn-ad-double", "btn-victory-vip-double"];
        hideIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
                el.classList.remove("btn-next-act2-cta");
                el.classList.add("hidden");
            }
        });

        const stepIdx = Number(this.timeExtensionsUsed) || 0;
        const maxSteps = TIME_EXTENSION_LADDER.length;
        const hasExtLeft = stepIdx < maxSteps;
        const nextSec = hasExtLeft ? TIME_EXTENSION_LADDER[stepIdx] : 0;
        const isTv = this.isAndroidTvMode();

        const timeExtBtn = document.getElementById("btn-ad-time-ext");
        if (timeExtBtn) {
            timeExtBtn.disabled = false;
            timeExtBtn.style.opacity = "1";
            if (hasExtLeft) {
                if (this.hasVipPass()) {
                    const vipExtKey = isTv ? "tvBtnVipTimeExt" : "btnVipTimeExt";
                    timeExtBtn.textContent = bt(vipExtKey, { sec: nextSec, step: stepIdx + 1, max: maxSteps })
                        || (isTv
                            ? `⚡ VIP ANINDA +${nextSec} sn EK SÜRE AL (${stepIdx + 1}/${maxSteps})`
                            : `⚡ VIP ANINDA +${nextSec} sn EK SÜRE AL (REKLAMSIZ • ${stepIdx + 1}/${maxSteps})`);
                    timeExtBtn.classList.remove("hidden", "tv-hide-ad-btn");
                } else {
                    timeExtBtn.textContent = t("btnTimeExtAd", { sec: nextSec, step: stepIdx + 1, max: maxSteps })
                        || `⏱️ +${nextSec} sn Ek Süre Al & Devam Et • Reklam İzle (${stepIdx + 1}/${maxSteps})`;
                    timeExtBtn.classList.toggle("hidden", isTv);
                    timeExtBtn.classList.toggle("tv-hide-ad-btn", isTv);
                    if (!isTv) this.preloadRewardedAd();
                }
            } else {
                timeExtBtn.classList.add("hidden");
            }
        }

        const vipRevBtn = document.getElementById("btn-gameover-vip-revive");
        if (vipRevBtn) {
            vipRevBtn.textContent = isTv
                ? (bt("tvBtnTimeExtVipCta") || "👑 TV + MOBİL VIP OL • ANINDA +15/+20/+25/+30 sn EK SÜRE")
                : (bt("btnTimeExtVipCta") || "👑 VIP OL • REKLAMSIZ ANINDA +15/+20/+25/+30 sn EK SÜRE");
            vipRevBtn.classList.toggle("hidden", this.hasVipPass() || !hasExtLeft);
        }

        const vipNudge = document.getElementById("btn-modal-vip-nudge");
        if (vipNudge) {
            vipNudge.textContent = isTv
                ? (bt("tvModalVipNudge") || "📺 TV Tam Sürüm & TV + Mobil Ömür Boyu VIP Seçenekleri")
                : (bt("modalVipNudge") || "🛡️ Reklamsız oyna • VIP ve Ömür Boyu seçenekler");
            vipNudge.classList.toggle("hidden", isTv ? this.hasVipPass() : this.hasNoForcedAds());
        }
        const bossPowBtnTe = document.getElementById("btn-ad-boss-powerup");
        if (bossPowBtnTe) {
            const isBossTe = Boolean(this.boss) || Boolean(this.levelInfo && this.levelInfo.isBossLevel);
            const showBossBoost = isBossTe && (this.levelFailStreak >= 2) && (!isTv || this.hasVipPass());
            if (showBossBoost) {
                bossPowBtnTe.textContent = this.hasVipPass()
                    ? (bt("btnVipBossPowerup") || "⚡ VIP BOSS GÜÇLENDİRME İLE TEKRAR DENE (+1 ♥ + 🛡 + %20 Hasar)")
                    : (t("btnAdBossPowerup") || "⚔️ BOSS GÜÇLENDİRME İLE TEKRAR DENE (+1 ♥ + 🛡 + %20 Hasar • Reklam)");
                bossPowBtnTe.disabled = false;
                bossPowBtnTe.style.opacity = "1";
                bossPowBtnTe.classList.remove("hidden", "tv-hide-ad-btn");
            } else {
                bossPowBtnTe.classList.add("hidden");
            }
        }
        const webCardTe = document.getElementById("web-play-install-card");
        if (webCardTe) webCardTe.classList.add("hidden");

        modal.classList.remove("hidden");
        this.syncModalTvPadCtaUI("time_expired");
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(35);
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
    }

    extendLevelTimeWithAd() {
        const stepIdx = Number(this.timeExtensionsUsed) || 0;
        if (stepIdx >= TIME_EXTENSION_LADDER.length || !this.player) return;
        const addSec = TIME_EXTENSION_LADDER[stepIdx];
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const isTv = this.isAndroidTvMode();

        const executeTimeGrant = (viaVip = false) => {
            this.timeExtensionsUsed = stepIdx + 1;
            this.levelTimeLeftSec = addSec;
            this._isTimeExpiredModal = false;
            this._lastTimerWarnSec = -1;
            document.getElementById("screen-modal").classList.add("hidden");
            const timeExtBtn = document.getElementById("btn-ad-time-ext");
            if (timeExtBtn) timeExtBtn.classList.add("hidden");

            this.player.hp = Math.max(1, this.player.hp || 1);
            this.player.invulnTimer = Math.max(this.player.invulnTimer || 0, 90);
            if (this.risingHazard) this.risingHazard.y = Math.max(this.risingHazard.y, this.player.y + 180);
            this.state = "playing";
            this.accumulator = 0;
            this.lastTime = performance.now();

            this.spawnParticles(this.player.x + 16, this.player.y + 16, 22, "#38bdf8", 4.5);
            const extMsg = t("toastTimeExtended", { sec: addSec }) || `⏱️ +${addSec} sn EK SÜRE EKLENDİ!`;
            this.floatingTexts.push(new window.FloatingText(this.player.x + 16, this.player.y - 20, extMsg, "#38bdf8"));
            if (window.sfx && typeof window.sfx.powerup === "function") {
                window.sfx.powerup();
            }
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("time_extension_claimed", {
                    seconds: addSec,
                    step: this.timeExtensionsUsed,
                    via_vip: Boolean(viaVip),
                    level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1)
                });
            }
            this.updateHUD();
        };

        if (this.hasVipPass()) {
            executeTimeGrant(true);
            const vipMsg = isTv
                ? (bt("toastTvVipInstantUsed") || "👑 VIP ayrıcalığı kullanıldı! Ek süre anında tanımlandı.")
                : (bt("toastVipInstantUsed") || "👑 VIP ayrıcalığı kullanıldı! Reklamsız anında ödül hesaba eklendi.");
            this.showQuickToast(vipMsg, "#ffd166");
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("vip_instant_reward_used", { placement: "time_extension" });
            }
            return;
        }

        if (isTv) return;

        this.showRewardedAd(
            t("adTimeExtTitle", { sec: addSec }) || `⏱️ +${addSec} Saniye Ek Süre Kazan`,
            t("adTimeExtDesc", { sec: addSec }) || `Reklam sonunda süre göstergene anında +${addSec} saniye eklenecek ve kaldığın yerden devam edeceksin!`,
            () => executeTimeGrant(false),
            { placement: "time_extension" }
        );
    }

    
    unlockAchievement(achId) {
        if (!achId) return;
        if (!this.unlockedAchievements) this.unlockedAchievements = new Set();
        if (this.unlockedAchievements.has(achId)) return;

        this.unlockedAchievements.add(achId);
        const ach = ACHIEVEMENTS_CATALOG.find((a) => a.id === achId);
        if (!ach) return;

        // 1. Android / Google Play Games Native API (isolated from internal test track & test override)
        const pgAchId = ach.pgId || ach.id;
        if (!this.isInternalLeaderboardMode() && !this._devAct2Override && window.MarinextCloudBridge && typeof window.MarinextCloudBridge.unlockPlayGamesAchievement === "function") {
            if (!this._pgSyncedAchievements) this._pgSyncedAchievements = new Set();
            if (!String(pgAchId).endsWith("AIQBQ") && !this._pgSyncedAchievements.has(pgAchId)) {
                try {
                    this._pgSyncedAchievements.add(pgAchId);
                    window.MarinextCloudBridge.unlockPlayGamesAchievement(pgAchId);
                } catch (e) {}
            }
        }

        // 1b. GA4 Analytics tracking
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("achievement_unlocked", {
                achievement_id: ach.id,
                is_act2: Boolean(this.isAct2Mode)
            });
        }

        // 2. In-game Currency Rewards
        if (ach.rewardEmeralds) {
            this.addEmeralds(ach.rewardEmeralds, false);
        }
        if (ach.rewardCoins) {
            this.addGoldCoins(ach.rewardCoins);
        }

        // 3. Show Google Play Games Style In-Game Banner
        this.showAchievementBanner(ach);
        this.saveProgress();
    }

    syncUnlockedAchievementsToPlayGames() {
        if (this.isInternalLeaderboardMode() || this._devAct2Override) return;
        if (!this.playGamesAuthed) return;
        if (!window.MarinextCloudBridge || typeof window.MarinextCloudBridge.unlockPlayGamesAchievement !== "function") return;
        if (!this.unlockedAchievements || this.unlockedAchievements.size === 0) return;
        if (!this._pgSyncedAchievements) this._pgSyncedAchievements = new Set();
        this.unlockedAchievements.forEach((achId) => {
            const ach = ACHIEVEMENTS_CATALOG.find((a) => a.id === achId);
            const pgId = ach ? (ach.pgId || ach.id) : "";
            if (!pgId || String(pgId).endsWith("AIQBQ") || this._pgSyncedAchievements.has(pgId)) return;
            try {
                this._pgSyncedAchievements.add(pgId);
                window.MarinextCloudBridge.unlockPlayGamesAchievement(pgId);
            } catch (e) {}
        });
    }

    showAchievementBanner(ach) {
        if (!ach) return;
        this._lastAchievementShown = ach;
        const banner = document.getElementById("achievement-toast");
        if (!banner) return;

        const langData = ach[this.lang] || ach.en || ach.tr;
        const titleEl = document.getElementById("ach-toast-title");
        const descEl = document.getElementById("ach-toast-desc");
        const iconEl = document.getElementById("ach-toast-icon");
        const xpEl = document.getElementById("ach-toast-xp");
        const headerEl = document.getElementById("ach-toast-header");

        if (titleEl) titleEl.textContent = langData.title;
        if (descEl) descEl.textContent = langData.desc + " (+" + ach.rewardEmeralds + " ❖)";
        if (iconEl) iconEl.textContent = ach.icon || "🏆";
        if (xpEl) xpEl.textContent = "+" + ach.xp + " XP";
        if (headerEl) {
            const hText = {
                tr: "🎮 PLAY GAMES • BAŞARIM AÇILDI!",
                en: "🎮 PLAY GAMES • ACHIEVEMENT UNLOCKED!",
                ko: "🎮 PLAY GAMES • 업적 달성!",
                ja: "🎮 PLAY GAMES • 実績解除！",
                zh: "🎮 PLAY GAMES • 成就解锁！",
                ru: "🎮 PLAY GAMES • ДОСТИЖЕНИЕ РАЗБЛОКИРОВАНО!",
                es: "🎮 PLAY GAMES • ¡LOGRO DESBLOQUEADO!",
                fr: "🎮 PLAY GAMES • SUCCÈS DÉBLOQUÉ !",
                it: "🎮 PLAY GAMES • OBIETTIVO SBLOCCATO!"
            };
            headerEl.textContent = hText[this.lang] || hText.en;
        }

        banner.classList.remove("hidden");
        requestAnimationFrame(() => {
            banner.style.transform = "translateX(-50%) translateY(0)";
            banner.style.opacity = "1";
        });

        if (window.sfx && typeof window.sfx.emerald === "function") {
            try { window.sfx.emerald(); } catch (e) {}
        }

        if (this._achToastTimer) clearTimeout(this._achToastTimer);
        this._achToastTimer = setTimeout(() => {
            banner.style.transform = "translateX(-50%) translateY(-140%)";
            banner.style.opacity = "0";
            setTimeout(() => {
                banner.classList.add("hidden");
            }, 400);
        }, 3800);
    }

    checkAndUnlockAchievementsOnVictory(earnedStars, clearMs) {
        this.unlockAchievement("ach_first_blood");

        if (earnedStars >= 3) {
            this.unlockAchievement("ach_flawless");
        }

        if (clearMs > 0 && clearMs <= 30000) {
            this.unlockAchievement("ach_speedrunner");
        }

        if (!this.isTrollMode && !this.isAct2Mode) {
            const currentLvl = (this.selectedLevel || 0) + 1;
            if (currentLvl >= 10) this.unlockAchievement("ach_world_1");
            if (currentLvl >= 20) this.unlockAchievement("ach_world_2");
            if (currentLvl >= 50) this.unlockAchievement("ach_world_5");
            if (currentLvl >= 100) this.unlockAchievement("ach_campaign_completed");
        } else if (!this.isTrollMode && this.isAct2Mode) {
            this.unlockAchievement("ach_beyondverse_explorer");
            if ((this.selectedAct2Level || 0) >= 49) {
                this.unlockAchievement("ach_beyondverse_conqueror");
            }
        }
    }

    openOfficialPlayGamesAchievements() {
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.showPlayGamesAchievements === "function") {
            window.MarinextCloudBridge.showPlayGamesAchievements();
        } else {
            const count = this.unlockedAchievements ? this.unlockedAchievements.size : 0;
            const alertMap = {
                tr: `🏆 Google Play Games Başarılar menüsü Android cihazlarda Play Games uygulaması üzerinden açılır.\n\nŞu ana kadar ${count} başarım kazandınız!`,
                en: `🏆 Google Play Games Achievements open via the Play Games app on Android devices.\n\nYou have unlocked ${count} achievements so far!`,
                ko: `🏆 Google Play Games 업적은 Android 기기의 Play Games 앱에서 열립니다.\n\n지금까지 ${count}개의 업적을 달성했습니다!`,
                ja: `🏆 Google Play Games 実績は Android 端末の Play Games アプリから開きます。\n\n現在までに ${count} 個の実績を解除しました！`,
                zh: `🏆 Google Play Games 成就菜单可在 Android 设备上通过 Play Games 应用打开。\n\n您目前已解锁 ${count} 项成就！`,
                ru: `🏆 Достижения Google Play Games открываются через приложение Play Games на Android.\n\nВы уже открыли достижений: ${count}!`,
                es: `🏆 Los logros de Google Play Games se abren desde la app Play Games en dispositivos Android.\n\n¡Ya has desbloqueado ${count} logros!`,
                fr: `🏆 Les succès Google Play Games s'ouvrent via l'application Play Games sur Android.\n\nVous avez déjà débloqué ${count} succès !`,
                it: `🏆 Gli obiettivi di Google Play Games si aprono tramite l'app Play Games sui dispositivi Android.\n\nHai sbloccato finora ${count} obiettivi!`
            };
            alert(alertMap[this.lang] || alertMap.en);
        }
    }

    triggerVictory() {
        this.resetInputs();
        if (window.MarinextTV && typeof window.MarinextTV.armMenuInputGuard === "function") {
            window.MarinextTV.armMenuInputGuard(480);
        }
        this._studioReturnModalState = null;
        this._isTimeExpiredModal = false;
        this._victoryEpoch = (this._victoryEpoch || 0) + 1;
        this._modalOpenEpoch = (this._modalOpenEpoch || 0) + 1;
        this.pendingBossPowerUp = null;
        this._bossPowerUpDamageMult = 1;
        this.state = "victory";
        this.finalizePendingVipExpiry();
        this.levelFailStreak = 0;
        window.sfx.victory();
        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;

        const earnedStars = this.player.hp >= 3 ? 3 : (this.player.hp === 2 ? 2 : 1);
        const clearMs = Math.max(4200, Math.round(performance.now() - (this.levelStartTimeMs || (performance.now() - 24000))));
        const isSandboxPlay = Boolean(
            this._devAct2Override && (
                (this.isAct2Mode && (!this.act2Unlocked || (this.selectedAct2Level || 0) >= (this.unlockedAct2Levels || 1))) ||
                (!this.isAct2Mode && !this.isTrollMode && (this.selectedLevel || 0) >= (this.unlockedLevels || 1))
            )
        );
        if (!isSandboxPlay) {
            if (!this.bestSpeedrunMs || clearMs < this.bestSpeedrunMs) {
                this.bestSpeedrunMs = clearMs;
            }
            this.totalCampaignScore = (this.totalCampaignScore || 0) + Math.max(500, this.score + earnedStars * 400);
        }

        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent('level_complete', {
                level: this.isAct2Mode ? (101 + (this.selectedAct2Level || 0)) : ((this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel) + 1),
                is_troll: this.isTrollMode,
                is_act2: Boolean(this.isAct2Mode),
                in_sub_chamber: "0",
                progress_pct: 100,
                world_id: (this.levelInfo && this.levelInfo.worldId) || "",
                scenario_type: (this.levelInfo && this.levelInfo.scenarioType) || "campaign",
                stars: earnedStars,
                duration_ms: clearMs,
                score: this.score || 0,
                measured_fps: Math.max(1, Math.round(this._measuredFps || this.currentFps || 60))
            });
        }

        let triggerAct2CelebrationNow = false;
        let claimedMilestoneNow = null;
        const isLevel100Victory = !isSandboxPlay && !this.isAct2Mode && !this.isTrollMode && this.selectedLevel === 99;
        if (!isSandboxPlay) {
            if (this.isAct2Mode) {
                const aIdx = this.selectedAct2Level || 0;
                this.starsPerAct2Level[aIdx] = Math.max(this.starsPerAct2Level[aIdx] || 0, earnedStars);
                if (aIdx + 1 >= this.unlockedAct2Levels && this.unlockedAct2Levels < 50) {
                    this.unlockedAct2Levels = aIdx + 2;
                }
                this._pendingResumeAfterVictoryMode = "act2";
                this._pendingResumeAct2Level = Math.min(49, aIdx + 1);
                if (!this.act2UnlockedAbilities) this.act2UnlockedAbilities = {};
                const tAbility = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                if (aIdx === 9 && !this.act2UnlockedAbilities.slam) {
                    this.act2UnlockedAbilities.slam = true;
                    this.showQuickToast(tAbility("toastAbilitySlam") || "💥 YENİ YETENEK: ZEMİN DARBESİ (S / Havada Aşağı)!", "#ffd166", 4800);
                    if (window.MarinextAnalytics) window.MarinextAnalytics.logEvent("ability_unlocked", { ability_id: "slam", level: 110 });
                } else if (aIdx === 19 && !this.act2UnlockedAbilities.timeSlow) {
                    this.act2UnlockedAbilities.timeSlow = true;
                    this.showQuickToast(tAbility("toastAbilityTimeSlow") || "⏱️ YENİ YETENEK: KRONO-FREN ZAMAN YAVAŞLATMA (Q / E)!", "#e0aaff", 4800);
                    if (window.MarinextAnalytics) window.MarinextAnalytics.logEvent("ability_unlocked", { ability_id: "timeSlow", level: 120 });
                } else if (aIdx === 29 && !this.act2UnlockedAbilities.companionDrone) {
                    this.act2UnlockedAbilities.companionDrone = true;
                    this.showQuickToast(tAbility("toastAbilityDrone") || "🤖 YENİ YOLDAŞ: SİBER MİNİ-DRONE AKTİF!", "#00f2fe", 4800);
                    if (window.MarinextAnalytics) window.MarinextAnalytics.logEvent("ability_unlocked", { ability_id: "companionDrone", level: 130 });
                }
            } else if (this.isTrollMode) {
                this.starsPerTrollLevel[this.selectedTrollLevel] = Math.max(this.starsPerTrollLevel[this.selectedTrollLevel] || 0, earnedStars);
                if (this.selectedTrollLevel + 1 >= this.unlockedTrollLevels && this.unlockedTrollLevels < 50) {
                    this.unlockedTrollLevels = this.selectedTrollLevel + 2;
                }
            } else {
                this.starsPerLevel[this.selectedLevel] = Math.max(this.starsPerLevel[this.selectedLevel] || 0, earnedStars);
                if (this.selectedLevel + 1 >= this.unlockedLevels && this.unlockedLevels < 100) {
                    this.unlockedLevels = this.selectedLevel + 2;
                }
                if (this.selectedLevel === 99) {
                    const firstTimeAct2 = !this.act2Unlocked;
                    this.act2Unlocked = true;
                    if (!this.act2UnlockedAbilities) this.act2UnlockedAbilities = {};
                    this.act2UnlockedAbilities.dash = true;
                    this._pendingResumeAfterVictoryMode = "act2";
                    this._pendingResumeAct2Level = Math.max(0, Math.min(49, (this.unlockedAct2Levels || 1) - 1));
                    if (firstTimeAct2 && window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("act2_unlocked", { level: 100 });
                        window.MarinextAnalytics.logEvent("ability_unlocked", { ability_id: "dash", level: 100 });
                    }
                    triggerAct2CelebrationNow = true;
                } else {
                    this._pendingResumeAfterVictoryMode = "campaign";
                    this._pendingResumeCampLevel = Math.min(99, this.selectedLevel + 1);
                }
            }
            claimedMilestoneNow = this.checkAndClaimTournamentMilestoneOnVictory();
            this.savedCheckpoint = null;
            this.activeCheckpoint = null;
            this.checkpointFreeReviveUsed = false;
            this.levelTimeLimitSec = 0;
            this.levelTimeLeftSec = 0;
            this.timeExtensionsUsed = 0;
            this._isTimeExpiredModal = false;
            this._lastTimerWarnSec = -1;
            this.syncAct2Milestones();
            this.syncMilestoneCustomizationUnlocks();
            this.syncAnalyticsUserProperties();
            this.saveProgress(true);
            this.syncLeaderboardToPlayGames();
        }

        const victoryCoachBox = document.getElementById("gameover-coach-box");
        if (victoryCoachBox) victoryCoachBox.classList.add("hidden");
        const modal = document.getElementById("screen-modal");
        const isFinal = this.isAct2Mode
            ? (this.selectedAct2Level === 49)
            : (this.isTrollMode ? (this.selectedTrollLevel === 49) : (this.selectedLevel === 99));
        document.getElementById("modal-title").textContent = isFinal ? d.finalVictoryTitle : d.victoryTitle;
        document.getElementById("modal-subtitle").textContent = `${"★".repeat(earnedStars)}${"☆".repeat(3 - earnedStars)}`;
        document.getElementById("modal-stats").classList.remove("hidden");
        document.getElementById("stat-emeralds").textContent = `${this.collectedEmeralds}/${this.totalLevelEmeralds} (${this.walletEmeralds})`;
        document.getElementById("stat-coins").textContent = this.collectedCoins;
        document.getElementById("stat-score").textContent = this.score;
        document.getElementById("btn-resume").classList.add("hidden");
        const revBtn = document.getElementById("btn-ad-revive");
        if (revBtn) revBtn.classList.add("hidden");
        const timeExtBtn = document.getElementById("btn-ad-time-ext");
        if (timeExtBtn) timeExtBtn.classList.add("hidden");
        this._isTimeExpiredModal = false;
        const vipRevBtn = document.getElementById("btn-gameover-vip-revive");
        if (vipRevBtn) vipRevBtn.classList.add("hidden");
        const dblBtn = document.getElementById("btn-ad-double");
        const isTvVictory = this.isAndroidTvMode();
        if (dblBtn) {
            if (!this.doubleRewardUsedInLevel) {
                if (this.hasVipPass()) {
                    const dblKey = isTvVictory ? "tvBtnVipInstantDoubleUnlimited" : "btnVipInstantDoubleUnlimited";
                    dblBtn.textContent = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, dblKey))
                        || "⚡ VIP ANINDA 2x ÖDÜL AL (SINIRSIZ • REKLAMSIZ)";
                    dblBtn.classList.remove("hidden", "tv-hide-ad-btn");
                } else {
                    const tUi = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
                    dblBtn.textContent = tUi("btnDoubleAd") || "⭐ Bölüm Ödüllerini 2'ye Katla & Reklam İzle (2x ✪❖◆)";
                    dblBtn.classList.remove("hidden");
                    dblBtn.classList.toggle("tv-hide-ad-btn", isTvVictory);
                }
            } else {
                dblBtn.classList.add("hidden");
            }
        }
        const vipDblBtn = document.getElementById("btn-victory-vip-double");
        if (vipDblBtn) {
            const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
            vipDblBtn.textContent = isTvVictory
                ? (bt("tvBtnVictoryVipDouble") || "👑 TV + MOBİL VIP OL • HER ZAFERDE ANINDA 2x ÖDÜL")
                : (bt("btnVictoryVipDouble") || "👑 VIP OL • HER ZAFERDE REKLAMSIZ ANINDA 2x ÖDÜL");
            vipDblBtn.classList.toggle("hidden", this.hasVipPass() || Boolean(this.doubleRewardUsedInLevel));
        }

        const vipNudge = document.getElementById("btn-modal-vip-nudge");
        if (vipNudge) {
            const btNudge = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
            vipNudge.textContent = isTvVictory
                ? (btNudge("tvModalVipNudge") || "📺 TV Tam Sürüm & TV + Mobil Ömür Boyu VIP Seçenekleri")
                : (btNudge("modalVipNudge") || "🛡️ Reklamsız oyna • VIP ve Ömür Boyu seçenekler");
            vipNudge.classList.toggle("hidden", isTvVictory ? this.hasVipPass() : this.hasNoForcedAds());
        }
        const bossPowBtnVic = document.getElementById("btn-ad-boss-powerup");
        if (bossPowBtnVic) bossPowBtnVic.classList.add("hidden");
        const webInstallCardVic = document.getElementById("web-play-install-card");
        if (webInstallCardVic) {
            let webDismissed = false;
            try { webDismissed = sessionStorage.getItem("marinext_web_install_dismissed") === "1"; } catch (e) {}
            const isIosWeb = typeof navigator !== "undefined" && /iPad|iPhone|iPod/i.test(navigator.userAgent || "");
            const showWebCard = !this.isNativeAndroid() && !isTvVictory && !isIosWeb && (Number(this.unlockedLevels) || 1) >= 3 && !webDismissed;
            if (showWebCard) {
                const tWeb = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                const wt = document.getElementById("web-play-install-title");
                const wd = document.getElementById("web-play-install-desc");
                const wb = document.getElementById("btn-web-play-install");
                if (wt) wt.textContent = tWeb("webPlayInstallTitle") || wt.textContent;
                if (wd) wd.textContent = tWeb("webPlayInstallDesc") || wd.textContent;
                if (wb) wb.textContent = tWeb("webPlayInstallBtn") || wb.textContent;
                webInstallCardVic.classList.remove("hidden");
            } else {
                webInstallCardVic.classList.add("hidden");
            }
        }

        const tUiModal = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const act2Banner = document.getElementById("modal-act2-banner");
        const act2BannerTitle = document.getElementById("modal-act2-banner-title");
        const act2BannerSub = document.getElementById("modal-act2-banner-sub");
        const nextBtn = document.getElementById("btn-next-level");
        const hasNext = this.isAct2Mode
            ? (this.selectedAct2Level < 49)
            : (this.isTrollMode ? (this.selectedTrollLevel < 49) : (this.selectedLevel < 99));

        if (isLevel100Victory) {
            if (act2Banner) act2Banner.classList.remove("hidden");
            if (act2BannerTitle) act2BannerTitle.textContent = tUiModal("act2ModalBannerTitle") || "🌌 YENİ EVREN AKTİF! 50 BÖLÜMLÜK ÖTE EVREN AÇILDI";
            if (act2BannerSub) act2BannerSub.textContent = tUiModal("act2ModalBannerSub") || "5 yeni dünya, gizli yadigar sandıkları ve ⚡ Faz Atılması seni bekliyor — hemen keşfet!";
            if (nextBtn) {
                nextBtn.textContent = tUiModal("act2NextLevel101Btn") || "🌌 ÖTE EVRENE DEVAM ET (BÖLÜM 101) ▶";
                nextBtn.classList.add("btn-next-act2-cta");
                nextBtn.classList.remove("hidden");
            }
        } else {
            if (act2Banner) act2Banner.classList.add("hidden");
            if (nextBtn) {
                nextBtn.classList.remove("btn-next-act2-cta");
                nextBtn.textContent = d.btnNextLevel;
                if (hasNext) {
                    nextBtn.classList.remove("hidden");
                } else {
                    nextBtn.classList.add("hidden");
                }
            }
        }

        this.levelsCompletedSinceLastAd = (this.levelsCompletedSinceLastAd || 0) + 1;
        if (!isSandboxPlay) {
            this.checkAndUnlockAchievementsOnVictory(earnedStars, clearMs);
        }

        if (triggerAct2CelebrationNow) {
            // Level 100 Grand Transition: keep victory summary modal hidden until the animated celebration concludes!
            modal.classList.add("hidden");
            this._pendingLevel100VictoryModal = true;
            this.openAct2CelebrationModal(true, { fromLevel100Victory: true });
            if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
                window.MarinextTvPad.pushHostContextIfChanged(false);
            }
            return;
        }

        modal.classList.remove("hidden");
        this.syncModalTvPadCtaUI("victory");
        if (claimedMilestoneNow) {
            setTimeout(() => {
                const tvPadOpen = ["screen-tv-pad", "screen-tv-pad-intro"].some((id) => {
                    const el = document.getElementById(id);
                    return el && !el.classList.contains("hidden");
                });
                if (this.state === "victory" && !tvPadOpen) {
                    this.openTournamentRewardModal(claimedMilestoneNow);
                }
            }, 380);
        }
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(35);
        }
        if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
            window.MarinextTvPad.pushHostContextIfChanged(false);
        }
        // Check Smart Non-Intrusive Interstitial (Every 2 victories & respects cooldown)
        this.checkSmartInterstitialOnVictory();

        // Smart Milestone In-App Rating prompt:
        // Prompts at the end of Level 1 (selectedLevel === 0), and continues reminding on subsequent victories if "Later" was chosen until rated!
        if (this._pendingVipExpiryFinalize) {
            this.finalizePendingVipExpiry();
        } else if (this.billingEntitlements && this.billingEntitlements.verifiedOnline && !this.hasVipPass()) {
            this.enforceVipEquipmentAccess({ silent: true, skipUiRefresh: true });
        }
        this.cancelRatePromptTimer();
        const hasRated = localStorage.getItem("marinext_rate_v1") === "done" || localStorage.getItem("marinext_rate_v1") === "feedback";
        if (this.isNativeAndroid() && !this.isTrollMode && !this.isAct2Mode && this.selectedLevel >= 0 && !hasRated) {
            this._ratePromptTimer = setTimeout(() => {
                this._ratePromptTimer = null;
                if (this.state === "playing") return;
                const tvPadOpen = ["screen-tv-pad", "screen-tv-pad-intro"].some((id) => {
                    const el = document.getElementById(id);
                    return el && !el.classList.contains("hidden");
                });
                if (tvPadOpen) return;
                this.applyRateModalLanguage();
                const rateModal = document.getElementById("screen-rate-app");
                if (rateModal) {
                    rateModal.classList.remove("hidden");
                    if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                        window.MarinextTV.scheduleFocusSync(40);
                    }
                }
            }, 1200);
        }
    }

    // ============================================================================
    // 📖 INTERACTIVE WALKTHROUGH & TUTORIAL CONTROLLER
    // ============================================================================
    shouldShowFirstPlayTutorial(levelIdx) {
        if (Number(levelIdx) !== 0) return false;
        try {
            if (localStorage.getItem("marinext_walkthrough_seen")) return false;
            const clearedFirst = (Number(this.unlockedLevels) > 1) ||
                (Array.isArray(this.starsPerLevel) && (Number(this.starsPerLevel[0]) || 0) > 0);
            if (clearedFirst) {
                localStorage.setItem("marinext_walkthrough_seen", "true");
                return false;
            }
        } catch (e) {}
        return true;
    }

    startCampaignLevelWithFirstTutorial(levelIdx) {
        if (this.shouldShowFirstPlayTutorial(levelIdx)) {
            this._pendingStartAfterTutorial = { levelIdx: Number(levelIdx) || 0, isTroll: false, isAct2: false };
            this.openTutorialModal(0);
            return;
        }
        this.startLevel(levelIdx, false, false);
    }

    openTutorialModal(stepIndex = 0) {
        this.tutorialCurrentStep = Math.max(0, stepIndex);
        const modal = document.getElementById("screen-tutorial");
        if (modal) {
            modal.classList.remove("hidden");
            this.renderTutorialStep();
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
        }
    }

    renderTutorialStep() {
        const langCatalog = (window.MARINEXT_TUTORIAL_DATA && window.MARINEXT_TUTORIAL_DATA[this.lang]) || (window.MARINEXT_TUTORIAL_DATA && window.MARINEXT_TUTORIAL_DATA.en) || {};
        const baseSteps = (langCatalog.steps && Array.isArray(langCatalog.steps) && langCatalog.steps.length > 0)
            ? langCatalog.steps
            : [
                {
                    badge: "Hareket ve Koşma",
                    icon: "🏃‍♂️",
                    title: "Sol ve Sağ Hareket Tuşları",
                    desc: "Ekranın sol altındaki ◀ Sol ve ▶ Sağ dokunmatik butonlarıyla kahramanınızı yönlendirebilirsiniz. Klavye ile oynuyorsanız A / D tuşlarını da kullanabilirsiniz."
                },
                {
                    badge: "Zıplama & Duvar Sıçraması",
                    icon: "🧗‍♂️",
                    title: "Yüksek Zıplama & Duvardan Sekme",
                    desc: "▲ Zıpla tuşuna basarak tuzakların üzerinden atlayın. Dik duvarlara tırmanmak için duvara değer değmez tekrar zıplayın!"
                },
                {
                    badge: "Gizemli Bloklar",
                    icon: "📦",
                    title: "[?] Bloklarından Güç Kazanın",
                    desc: "Sarı renkli [?] bloklarına alttan kafanızla vurarak Ateş Topu, Kalkan ve Hız İksiri kazanın!"
                },
                {
                    badge: "Asansörler & Görevler",
                    icon: "🛗",
                    title: "Hareketli Asansörler ile Yeraltına İnin",
                    desc: "Hareketli asansör kabinine binerek gizli yeraltı sektörlerine inin ve Görev Yıldızlarını toplayın!"
                }
            ];
        const isTv = this.isAndroidTvMode();
        const tvOverrideSteps = isTv && window.MARINEXT_TUTORIAL_TV_STEPS
            ? (window.MARINEXT_TUTORIAL_TV_STEPS[this.lang] || window.MARINEXT_TUTORIAL_TV_STEPS.en)
            : null;
        const steps = (Array.isArray(tvOverrideSteps) && tvOverrideSteps.length >= 3)
            ? baseSteps.map((st, idx) => (idx < 3 && tvOverrideSteps[idx]) ? tvOverrideSteps[idx] : st)
            : baseSteps;

        this.tutorialCurrentStep = Math.max(0, Math.min(this.tutorialCurrentStep, steps.length - 1));
        const step = steps[this.tutorialCurrentStep] || steps[0];

        const titleEl = document.getElementById("tutorial-modal-title");
        if (titleEl) titleEl.textContent = langCatalog.modalTitle || "Başlangıç Rehberi & Temel Kontroller";

        const badgeEl = document.getElementById("tutorial-modal-step-badge");
        if (badgeEl) badgeEl.textContent = `${langCatalog.stepWord || 'Adım'} ${this.tutorialCurrentStep + 1} / ${steps.length}`;

        const skipBtn = document.getElementById("btn-tutorial-skip");
        if (skipBtn) skipBtn.textContent = langCatalog.skipBtn || "Rehberi Atla ✕";

        const bodyEl = document.getElementById("tutorial-card-body");
        if (bodyEl) {
            // Localized visual mini-diagram badges for each step across all 9 languages
            const VISUAL_SNIPPET_LABELS = {
                tr: {
                    leftRight: "◀ SOL | SAĞ ▶",
                    jump: "▲ ZIPLA",
                    wallTouch: "🧗‍♂️ Duvara Çarp",
                    wallBounce: "▲ DUVARDAN SEK",
                    fireShield: "🔥 Ateş • 🛡️ Kalkan • ⚡ Hız",
                    elevator: "🛗 Asansör Kabini ➔ ★ Yeraltı Yıldızları (+Coin)"
                },
                en: {
                    leftRight: "◀ LEFT | RIGHT ▶",
                    jump: "▲ JUMP",
                    wallTouch: "🧗‍♂️ Touch Wall",
                    wallBounce: "▲ WALL BOUNCE",
                    fireShield: "🔥 Fireball • 🛡️ Shield • ⚡ Speed",
                    elevator: "🛗 Cyber Elevator ➔ ★ Underground Stars (+Coins)"
                },
                ko: {
                    leftRight: "◀ 좌측 | 우측 ▶",
                    jump: "▲ 점프",
                    wallTouch: "🧗‍♂️ 벽 접촉",
                    wallBounce: "▲ 벽 차기 점프",
                    fireShield: "🔥 파이어볼 • 🛡️ 실드 • ⚡ 스피드",
                    elevator: "🛗 엘리베이터 ➔ ★ 지하 보너스 별 (+코인)"
                },
                ja: {
                    leftRight: "◀ 左移動 | 右移動 ▶",
                    jump: "▲ ジャンプ",
                    wallTouch: "🧗‍♂️ 壁にタッチ",
                    wallBounce: "▲ 壁キックジャンプ",
                    fireShield: "🔥 火の玉 • 🛡️ シールド • ⚡ 加速",
                    elevator: "🛗 エレベーター ➔ ★ 地下ボーナススター (+コイン)"
                },
                zh: {
                    leftRight: "◀ 向左 | 向右 ▶",
                    jump: "▲ 跳跃",
                    wallTouch: "🧗‍♂️ 触碰墙壁",
                    wallBounce: "▲ 蹬墙跳",
                    fireShield: "🔥 火球 • 🛡️ 能量护盾 • ⚡ 极速",
                    elevator: "🛗 电梯车厢 ➔ ★ 地下关卡星星 (+金币)"
                },
                ru: {
                    leftRight: "◀ ВЛЕВО | ВПРАВО ▶",
                    jump: "▲ ПРЫЖОК",
                    wallTouch: "🧗‍♂️ Касание стены",
                    wallBounce: "▲ ОТСКОК ОТ СТЕНЫ",
                    fireShield: "🔥 Огонь • 🛡️ Щит • ⚡ Скорость",
                    elevator: "🛗 Лифт ➔ ★ Подземные звёзды (+Монеты)"
                },
                es: {
                    leftRight: "◀ IZQUIERDA | DERECHA ▶",
                    jump: "▲ SALTAR",
                    wallTouch: "🧗‍♂️ Tocar pared",
                    wallBounce: "▲ REBOTE DE PARED",
                    fireShield: "🔥 Bola de fuego • 🛡️ Escudo • ⚡ Velocidad",
                    elevator: "🛗 Ascensor ➔ ★ Estrellas subterráneas (+Monedas)"
                },
                fr: {
                    leftRight: "◀ GAUCHE | DROITE ▶",
                    jump: "▲ SAUTER",
                    wallTouch: "🧗‍♂️ Toucher le mur",
                    wallBounce: "▲ SAUT MURAL",
                    fireShield: "🔥 Feu • 🛡️ Bouclier • ⚡ Vitesse",
                    elevator: "🛗 Ascenseur ➔ ★ Étoiles souterraines (+Pièces)"
                },
                it: {
                    leftRight: "◀ SINISTRA | DESTRA ▶",
                    jump: "▲ SALTA",
                    wallTouch: "🧗‍♂️ Tocca il muro",
                    wallBounce: "▲ SALTO SUL MURO",
                    fireShield: "🔥 Fuoco • 🛡️ Scudo • ⚡ Velocità",
                    elevator: "🛗 Ascensore ➔ ★ Stelle sotterranee (+Monete)"
                }
            };
            const vLab = VISUAL_SNIPPET_LABELS[this.lang] || VISUAL_SNIPPET_LABELS.en;

            let visualSnippet = "";
            if (this.tutorialCurrentStep === 0) {
                visualSnippet = isTv
                    ? `
                    <div style="display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:10px; margin-top:10px; background:rgba(0,0,0,0.35); padding:8px 12px; border-radius:8px; border:1px dashed rgba(0,242,254,0.4);">
                        <span style="background:rgba(0,242,254,0.18); border:1.5px solid #00f2fe; color:#00f2fe; padding:6px 14px; border-radius:6px; font-weight:800; font-size:12.5px;">📺 D-PAD ◀ ▶</span>
                        <span style="color:#ffd166; font-size:16px;">⇄</span>
                        <span style="color:#94a3b8; font-size:12px; font-weight:700; background:rgba(255,255,255,0.08); padding:5px 9px; border-radius:4px;">🎮 STICK / 📱 PAD</span>
                    </div>
                `
                    : `
                    <div style="display:flex; justify-content:center; align-items:center; gap:10px; margin-top:10px; background:rgba(0,0,0,0.35); padding:8px 12px; border-radius:8px; border:1px dashed rgba(0,242,254,0.4);">
                        <span style="background:rgba(0,242,254,0.18); border:1.5px solid #00f2fe; color:#00f2fe; padding:6px 14px; border-radius:6px; font-weight:800; font-size:12.5px;">${vLab.leftRight}</span>
                        <span style="color:#ffd166; font-size:16px;">⇄</span>
                        <span style="color:#94a3b8; font-size:12px; font-weight:700; background:rgba(255,255,255,0.08); padding:5px 9px; border-radius:4px;">[ A / D ]</span>
                    </div>
                `;
            } else if (this.tutorialCurrentStep === 1) {
                const tvJumpChip = isTv ? `📺 ▲ / 🎮 A • ${vLab.jump}` : vLab.jump;
                visualSnippet = `
                    <div style="display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:8px; margin-top:10px; background:rgba(0,0,0,0.35); padding:8px 12px; border-radius:8px; border:1px dashed rgba(6,214,160,0.4);">
                        <span style="background:rgba(6,214,160,0.18); border:1.5px solid #06d6a0; color:#06d6a0; padding:6px 12px; border-radius:6px; font-weight:800; font-size:12.5px;">${tvJumpChip}</span>
                        <span style="color:#ffd166; font-size:14px;">➔ ${vLab.wallTouch} ➔</span>
                        <span style="background:rgba(255,42,133,0.18); border:1.5px solid #ff2a85; color:#ff2a85; padding:6px 12px; border-radius:6px; font-weight:800; font-size:12.5px;">${vLab.wallBounce}</span>
                    </div>
                `;
            } else if (this.tutorialCurrentStep === 2) {
                visualSnippet = `
                    <div style="display:flex; justify-content:center; align-items:center; gap:10px; margin-top:10px; background:rgba(0,0,0,0.35); padding:8px 12px; border-radius:8px; border:1px dashed rgba(255,209,102,0.4);">
                        <span style="background:rgba(255,209,102,0.25); border:1.5px solid #ffd166; color:#ffd166; padding:6px 12px; border-radius:6px; font-weight:900; font-size:14px; box-shadow:0 0 10px rgba(255,209,102,0.4);">[ ? ]</span>
                        <span style="color:#ffd166; font-size:14px;">➔</span>
                        <span style="color:#f0fdff; font-size:12.5px; font-weight:800;">${vLab.fireShield}</span>
                    </div>
                `;
            } else if (this.tutorialCurrentStep === 3) {
                visualSnippet = `
                    <div style="display:flex; justify-content:center; align-items:center; gap:8px; margin-top:10px; background:rgba(0,0,0,0.35); padding:8px 12px; border-radius:8px; border:1px dashed rgba(181,55,242,0.4);">
                        <span style="color:#00f2fe; font-size:12.5px; font-weight:800;">${vLab.elevator}</span>
                    </div>
                `;
            }

            bodyEl.innerHTML = `
                <div style="background: rgba(0, 242, 254, 0.08); border: 1.5px solid rgba(0, 242, 254, 0.35); border-left: 5px solid #00f2fe; padding: 14px 16px; border-radius: 10px; margin-bottom: 8px; display: flex; align-items: flex-start; gap: 14px;">
                    <div style="font-size: 38px; line-height: 1; flex-shrink: 0; background: rgba(0, 242, 254, 0.15); border-radius: 12px; padding: 10px; border: 1px solid rgba(0, 242, 254, 0.35);">${step.icon || '🎮'}</div>
                    <div style="flex: 1;">
                        <div style="display: inline-block; background: rgba(255, 209, 102, 0.18); color: #ffd166; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 4px; margin-bottom: 6px; border: 1px solid rgba(255, 209, 102, 0.4); text-transform: uppercase;">
                            ${step.badge || ''}
                        </div>
                        <h3 style="color: #00f2fe; margin: 0 0 6px 0; font-size: 16.5px; font-weight: 800;">${step.title || ''}</h3>
                        <p style="margin: 0; color: #e2e8f0; font-size: 13.5px; line-height: 1.55;">${step.desc || ''}</p>
                        ${visualSnippet}
                    </div>
                </div>
            `;
        }

        const prevBtn = document.getElementById("btn-tutorial-prev");
        if (prevBtn) {
            prevBtn.textContent = langCatalog.prevBtn || "◀ Geri";
            prevBtn.disabled = this.tutorialCurrentStep === 0;
            prevBtn.style.opacity = this.tutorialCurrentStep === 0 ? "0.4" : "1";
            if (prevBtn.disabled && document.activeElement === prevBtn && window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(30);
            }
        }

        const nextBtn = document.getElementById("btn-tutorial-next");
        if (nextBtn) {
            const isLast = this.tutorialCurrentStep === steps.length - 1;
            nextBtn.textContent = isLast ? (langCatalog.finishBtn || "Tamamla ✓") : (langCatalog.nextBtn || "İleri ▶");
            nextBtn.style.background = isLast ? "linear-gradient(135deg, #06d6a0, #059669)" : "linear-gradient(135deg, #00f2fe, #4facfe)";
        }

        const dotsContainer = document.getElementById("tutorial-dots-row");
        if (dotsContainer) {
            dotsContainer.innerHTML = steps.map((_, idx) => `
                <span class="tutorial-dot ${idx === this.tutorialCurrentStep ? 'active' : ''}" style="width: 10px; height: 10px; border-radius: 50%; background: ${idx === this.tutorialCurrentStep ? '#00f2fe' : 'rgba(255, 255, 255, 0.25)'}; display: inline-block;"></span>
            `).join('');
        }
    }

    closeTutorialModal() {
        try {
            localStorage.setItem("marinext_walkthrough_seen", "true");
        } catch (e) {}
        const modal = document.getElementById("screen-tutorial");
        if (modal) modal.classList.add("hidden");
        const pending = this._pendingStartAfterTutorial;
        this._pendingStartAfterTutorial = null;
        if (pending && Number.isFinite(pending.levelIdx)) {
            this.startLevel(pending.levelIdx, Boolean(pending.isTroll), Boolean(pending.isAct2));
            return;
        }
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(60);
        }
        if (window.MarinextTvPad && typeof window.MarinextTvPad.scheduleStartupIntroCheck === "function") {
            window.MarinextTvPad.scheduleStartupIntroCheck(350);
        }
    }

    // ============================================================================
    // 📺 GOOGLE ADMOB NATIVE + UMP (GDPR) + WEB AKILLI REKLAM YÖNETİCİSİ
    // ============================================================================
    getCurrentBuildTrack() {
        let nativeTrack = "";
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getBuildTrack === "function") {
            try { nativeTrack = window.MarinextCloudBridge.getBuildTrack(); } catch (e) {}
        }
        return nativeTrack || localStorage.getItem("marinext_test_track") || "production";
    }

    isInternalLeaderboardMode() {
        return this.getCurrentBuildTrack() === "internal" || Boolean(this._isPreReleaseBuild);
    }

    getLeaderboardCacheKey() {
        return this.isInternalLeaderboardMode()
            ? "marinext2100_lb_cache_v7_internal"
            : "marinext2100_lb_cache_v7_public";
    }

    isAdTestingActive() {
        if (window.MarinextRemoteConfig && window.MarinextRemoteConfig.rawVersionData) {
            this.syncPreReleaseSafetyFromRemote(window.MarinextRemoteConfig.rawVersionData);
        }
        const track = this.getCurrentBuildTrack();
        const isDev = localStorage.getItem("marinext_dev_mode") === "1";
        // Google AdMob & Play Console Policy:
        // internal & alpha tracks AND pre-release builds ALWAYS use Google official sample test ads (100% fill, zero ban risk)
        // Only production track uses real monetization ads
        return track !== "production" || isDev || Boolean(this._isPreReleaseBuild);
    }

    getRewardedAdUnitId() {
        return this.isAdTestingActive()
            ? "ca-app-pub-3940256099942544/5224354917"
            : ADMOB_CONFIG.rewardedAdUnitId;
    }

    getInterstitialAdUnitId() {
        return this.isAdTestingActive()
            ? "ca-app-pub-3940256099942544/1033173712"
            : ADMOB_CONFIG.interstitialAdUnitId;
    }

    getAdMobInitOptions(isTesting, childSafeFallback = false) {
        let deviceHash = "";
        if (isTesting && window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAdMobTestDeviceId === "function") {
            try {
                const rawHash = window.MarinextCloudBridge.getAdMobTestDeviceId();
                if (rawHash && /^[0-9A-Za-z]{16,}$/.test(String(rawHash).trim())) {
                    deviceHash = String(rawHash).trim();
                }
            } catch (e) {}
        }
        const useChildSafe = Boolean(childSafeFallback || this._forceChildSafeAdConfig);
        return {
            initializeForTesting: isTesting,
            ...(isTesting && deviceHash ? { testingDevices: [deviceHash] } : {}),
            ...(useChildSafe ? {
                tagForChildDirectedTreatment: true,
                tagForUnderAgeOfConsent: true
            } : {}),
            maxAdContentRating: "General"
        };
    }

    async _awaitWithTimeout(promise, timeoutMs) {
        if (!promise) return null;
        return await Promise.race([
            promise,
            new Promise((resolve) => setTimeout(resolve, timeoutMs))
        ]);
    }

    async _ensureAdMobReady(allowDevTest = false) {
        if (this.isAndroidTvMode() || (this.hasVipPass() && !allowDevTest)) return;
        const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
        if (!capAdMob || typeof capAdMob.initialize !== "function") return;
        if (!this.adMobInitialized && this._adMobInitPromise) {
            try { await this._awaitWithTimeout(this._adMobInitPromise, 4500); } catch (e) {}
        }
        if (!this.adMobInitialized && (!this.hasVipPass() || allowDevTest)) {
            try {
                await this._awaitWithTimeout(this.initAdMob(allowDevTest), 5500);
            } catch (initErr) {}
        }
    }

    async initAdMob(allowDevTest = false) {
        if (this.isAndroidTvMode() || (this.hasVipPass() && !allowDevTest)) return;
        if (this._adMobInitPromise) return this._adMobInitPromise;
        const myGen = this._adMobInitGen || 0;
        this._adMobInitPromise = (async () => {
            try {
                const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
                if (capAdMob && typeof capAdMob.initialize === "function") {
                    // 1. Google EU User Consent Policy (UMP SDK) Compliance (bounded so offline/slow UMP never stalls init)
                    if (typeof capAdMob.requestConsentInfo === "function") {
                        try {
                            const consentInfo = await Promise.race([
                                capAdMob.requestConsentInfo(),
                                new Promise((_, reject) => setTimeout(() => reject(new Error("UMP timeout")), 3500))
                            ]);
                            if (myGen !== this._adMobInitGen) return;
                            this._lastUmpStatus = (consentInfo && consentInfo.status) ? String(consentInfo.status) : "ok";
                            if (
                                consentInfo &&
                                consentInfo.isConsentFormAvailable &&
                                consentInfo.status === "REQUIRED" &&
                                typeof capAdMob.showConsentForm === "function"
                            ) {
                                await capAdMob.showConsentForm();
                                if (myGen !== this._adMobInitGen) return;
                            }
                        } catch (consentErr) {
                            this._lastUmpStatus = "err:" + String((consentErr && consentErr.message) || "fail").replace(/[\r\n]+/g, " ").trim().slice(0, 16);
                            // Ignore UMP errors or timeouts so AdMob initialization proceeds reliably
                        }
                    }
                    if (myGen !== this._adMobInitGen) return;
                    // 2. Initialize AdMob with General Audience Content Rating Compliance
                    const isTesting = this.isAdTestingActive();
                    this._adMobInitIsTesting = isTesting;
                    await capAdMob.initialize(this.getAdMobInitOptions(isTesting));
                    if (myGen !== this._adMobInitGen) return;
                    await new Promise((r) => setTimeout(r, 750));
                    if (myGen !== this._adMobInitGen) return;
                    this.adMobInitialized = true;
                    try {
                        if (typeof capAdMob.setApplicationMuted === "function" && window.sfx) {
                            capAdMob.setApplicationMuted({
                                muted: Boolean(window.sfx.sfxMuted && window.sfx.musicMuted)
                            });
                        }
                    } catch (err) {}
                    if (!this.hasVipPass()) {
                        this.preloadRewardedAd();
                    }
                }
            } catch (e) {
                // Browser environment fallback
            } finally {
                if (myGen === this._adMobInitGen && !this.adMobInitialized) {
                    this._adMobInitPromise = null;
                }
            }
        })();
        return this._adMobInitPromise;
    }

    reinitAdMobForCurrentTrack() {
        this._adMobInitGen = (this._adMobInitGen || 0) + 1;
        this._adMobInitIsTesting = null;
        this.adMobInitialized = false;
        this._adMobInitPromise = null;
        this._rewardedAdPreloaded = false;
        this._rewardedAdPreloading = false;
        this._rewardedPreloadPromise = null;
        this._forceChildSafeAdConfig = false;
        if (this.isAndroidTvMode() || this.hasVipPass()) return Promise.resolve();
        return this.initAdMob();
    }

    updateAdConsentUI() {
        const statusEl = document.getElementById("personalized-ads-status") || document.getElementById("ad-personalization-status");
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        if (statusEl) {
            statusEl.textContent = this.personalizedAds
                ? (t("adConsentPersonalized") || "KİŞİSELLEŞTİRİLMİŞ ✓")
                : (t("adConsentStandard") || "STANDART (KİŞİSEL OLMAYAN)");
            statusEl.style.color = this.personalizedAds ? "#06d6a0" : "#ffd166";
        }
    }

    async manageAdPrivacyConsent() {
        this.updateAdConsentUI();
        const adConsentModal = document.getElementById("screen-ad-consent");
        if (adConsentModal) {
            adConsentModal.classList.remove("hidden");
        }
    }

    openFeedbackModal() {
        const statusEl = document.getElementById("feedback-status-banner") || document.getElementById("feedback-status-box");
        if (statusEl) {
            statusEl.textContent = "";
            statusEl.classList.add("hidden");
            statusEl.style.color = "#06d6a0";
        }
        const modal = document.getElementById("screen-feedback");
        if (modal) modal.classList.remove("hidden");
    }

    submitFeedbackToPlayConsole(openPlayStore = true) {
        const msgInput = document.getElementById("feedback-message-input");
        const statusEl = document.getElementById("feedback-status-banner") || document.getElementById("feedback-status-box");
        const rawText = msgInput ? msgInput.value.trim() : "";
        const stars = this.feedbackStars || 5;
        const cat = this.feedbackCategory || "Öneri & Yeni Fikir";

        let appVerName = MARINEXT_APP_VERSION_NAME;
        let appVerCode = MARINEXT_APP_VERSION_CODE;
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAppVersionInfo === "function") {
            try {
                const info = JSON.parse(window.MarinextCloudBridge.getAppVersionInfo());
                if (info) {
                    if (info.versionName) appVerName = String(info.versionName);
                    if (Number.isFinite(Number(info.versionCode))) appVerCode = Number(info.versionCode);
                }
            } catch (e) {}
        }

        const feedbackStageNum = this.isAct2Mode
            ? (101 + (Number(this.selectedAct2Level) || 0))
            : (this.isTrollMode ? ((Number(this.selectedTrollLevel) || 0) + 1) : ((Number(this.selectedLevel) || 0) + 1));
        const feedbackStageLabel = this.isAct2Mode
            ? `Beyondverse ${feedbackStageNum}/150`
            : (this.isTrollMode ? `Troll ${feedbackStageNum}/50` : `Stage ${feedbackStageNum}/100`);

        const reportPayload = {
            app: "Marinext 2100",
            version: `${appVerName} (code ${appVerCode})`,
            stars,
            category: cat,
            message: rawText || "(Yıldız puanı gönderildi)",
            level: feedbackStageNum,
            isAct2: Boolean(this.isAct2Mode),
            isTroll: Boolean(this.isTrollMode),
            unlockedLevels: this.unlockedLevels,
            unlockedAct2Levels: this.unlockedAct2Levels || 1,
            fpsMode: this.targetFps,
            timestamp: new Date().toISOString()
        };

        try {
            const history = JSON.parse(localStorage.getItem("marinext_feedback_history") || "[]");
            history.push(reportPayload);
            localStorage.setItem("marinext_feedback_history", JSON.stringify(history.slice(-20)));
        } catch (e) {}

        const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);
        const summaryText = `[Marinext 2100 v${appVerName} • ${cat} • ${"★".repeat(stars)} • ${feedbackStageLabel}] ${rawText}`;

        if (openPlayStore) {
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("rate_store_opened", { source: "feedback_modal" });
            }
            if (statusEl) {
                statusEl.classList.remove("hidden");
                statusEl.style.color = "#06d6a0";
                statusEl.textContent = trTxt("✅ Google Play Store puanlama ekranı açılıyor... (Mesajınız panoya kopyalandı)");
            }
            try {
                if (navigator.clipboard && rawText) {
                    navigator.clipboard.writeText(summaryText).catch(() => {});
                }
            } catch (e) {}
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.openPlayStoreFeedback === "function") {
                try {
                    window.MarinextCloudBridge.openPlayStoreFeedback(rawText ? summaryText : "");
                    return;
                } catch (e) {}
            } else if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.openPlayStoreRate === "function") {
                try {
                    window.MarinextCloudBridge.openPlayStoreRate();
                    return;
                } catch (e) {}
            }
            this.openExternalUrlSafe("https://play.google.com/store/apps/details?id=com.cgstudiohome.marinext2100");
        } else {
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.submitDirectFeedback === "function") {
                try {
                    window.MarinextCloudBridge.submitDirectFeedback(JSON.stringify(reportPayload));
                    if (statusEl) {
                        statusEl.classList.remove("hidden");
                        statusEl.style.color = "#06d6a0";
                        statusEl.textContent = trTxt("✅ Geri bildiriminiz geliştirici ekibe iletildi! Teşekkür ederiz.");
                    }
                    if (msgInput) msgInput.value = "";
                    return;
                } catch (e) {}
            }
            if (this.isAndroidTvMode()) {
                if (typeof window.onMarinextTvExternalFallback === "function") {
                    window.onMarinextTvExternalFallback("email_feedback");
                }
                if (statusEl) {
                    statusEl.classList.remove("hidden");
                    statusEl.style.color = "#38bdf8";
                    statusEl.textContent = "info@erpdanisman.com";
                }
                return;
            }
            const subject = encodeURIComponent(`Marinext 2100 Feedback (${cat} - ${stars}★)`);
            const body = encodeURIComponent(`${summaryText}\n\nFPS: ${this.targetFps === "auto" ? "AUTO" : this.targetFps + " FPS"}\nStage: ${this.unlockedLevels}/100`);
            window.open(`mailto:info@erpdanisman.com?subject=${subject}&body=${body}`, "_self");
            if (statusEl) {
                statusEl.classList.remove("hidden");
                statusEl.style.color = "#06d6a0";
                statusEl.textContent = trTxt("✅ Geri bildirim raporu hazırlandı! Teşekkür ederiz.");
            }
        }
    }

    // ============================================================================
    // 🏆 HYBRID LEADERBOARD & GOOGLE PLAY GAMES RANKINGS ENGINE (FIREBASE RTDB + PLAY GAMES)
    // ============================================================================
    getPlayerLeaderboardMetrics() {
        const act1Stars = (this.starsPerLevel || []).reduce((acc, s) => acc + (Number(s) || 0), 0);
        const act2Stars = (this.starsPerAct2Level || []).reduce((acc, s) => acc + (Number(s) || 0), 0);
        const totalStars = act1Stars + act2Stars;
        const clearedAct1 = Math.min(100, (this.starsPerLevel || []).slice(0, 100).filter((s) => Number(s) > 0).length);
        const clearedAct2 = this.act2Unlocked
            ? Math.min(100, (this.starsPerAct2Level || []).slice(0, 100).filter((s) => Number(s) > 0).length)
            : 0;
        const clearedLevels = Math.min(200, clearedAct1 + clearedAct2);
        const bossesDefeated = Math.floor(clearedAct1 / 5) + Math.floor(clearedAct2 / 10);
        const computedScore = Math.max(
            Number(this.totalCampaignScore) || 0,
            clearedLevels * 2450 + totalStars * 650 + (this.walletEmeralds || 0) * 180 + (this.walletGoldCoins || 0) * 45 + (this.score || 0)
        );
        const treasurePoints = (this.walletEmeralds || 0) * 10 + (this.walletGoldCoins || 0) + (this.ownedCharacters ? this.ownedCharacters.length * 35 : 35);
        const speedMs = (this.bestSpeedrunMs && this.bestSpeedrunMs > 0)
            ? this.bestSpeedrunMs
            : (clearedLevels > 0 ? Math.max(14800, 42500 - clearedLevels * 260 - totalStars * 45) : 999999);
        return {
            score: computedScore,
            progress: clearedLevels,
            bosses: bossesDefeated,
            totalStars,
            emerald: treasurePoints,
            rawEmeralds: this.walletEmeralds || 0,
            rawGold: this.walletGoldCoins || 0,
            speedrun: speedMs
        };
    }

    getOrCreateCloudPlayerUid() {
        if (this.playGamesPlayerId && String(this.playGamesPlayerId).trim().length > 2) {
            const safePg = String(this.playGamesPlayerId).trim().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 58);
            return "pg_" + safePg;
        }
        try {
            let uid = localStorage.getItem("marinext2100_player_uid_v5");
            if (!uid || uid.length < 5) {
                uid = "p_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
                localStorage.setItem("marinext2100_player_uid_v5", uid);
            }
            return uid.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 62);
        } catch (e) {
            if (!this._fallbackUid) {
                this._fallbackUid = "p_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
            }
            return this._fallbackUid;
        }
    }

    getFirebaseRtdbLeaderboardUrl() {
        return this.isInternalLeaderboardMode()
            ? "https://marinext-2100-default-rtdb.europe-west1.firebasedatabase.app/leaderboard/_internal_sandbox"
            : "https://marinext-2100-default-rtdb.europe-west1.firebasedatabase.app/leaderboard";
    }

    normalizeRtdbLeaderboardMap(rawObj) {
        if (!rawObj || typeof rawObj !== "object") return [];
        const isInternal = this.isInternalLeaderboardMode();
        const rows = [];
        for (const [key, val] of Object.entries(rawObj)) {
            if (!key || key.startsWith("_")) continue;
            if (!val || typeof val !== "object" || !val.name) continue;
            const rowTrack = String(val.track || "production");
            if (!isInternal && rowTrack === "internal") continue;
            const pid = String(val.playerId || key || "").trim();
            const cleanName = String(val.name || "Oyuncu").trim().slice(0, 32);
            const cleanScore = Math.max(0, Number(val.score) || 0);
            const cleanProgress = Math.max(0, Math.min(200, Number(val.progress) || 0));
            if (cleanProgress <= 0 && cleanScore <= 10000) continue;
            rows.push({
                playerId: pid,
                name: cleanName,
                avatar: String(val.avatar || "⚔️").slice(0, 8),
                heroTitle: String(val.heroTitle || "Marinext 2100 Oyuncusu").slice(0, 40),
                country: String(val.country || "🇹🇷"),
                weeklyActive: val.weeklyActive !== false,
                score: cleanScore,
                progress: cleanProgress,
                emerald: Math.max(0, Number(val.emerald) || 0),
                speedrun: Math.max(4000, Number(val.speedrun) || 999999),
                act2Unlocked: Boolean(val.act2Unlocked || cleanProgress > 100),
                updatedAt: Number(val.updatedAt) || 0,
                track: rowTrack,
                fromRtdb: true
            });
        }
        return rows.sort((a, b) => (b.score - a.score) || (b.progress - a.progress));
    }

    async fetchLiveCloudLeaderboard() {
        const baseUrl = this.getFirebaseRtdbLeaderboardUrl();
        try {
            const resp = await fetch(`${baseUrl}.json?t=${Date.now()}`, { cache: "no-store" });
            if (!resp.ok) return;
            const parsed = await resp.json();
            const list = this.normalizeRtdbLeaderboardMap(parsed);
            this.cloudLeaderboardEntries = list;
            try {
                localStorage.setItem(this.getLeaderboardCacheKey(), JSON.stringify(list));
            } catch (e) {}
            const lbScreen = document.getElementById("screen-leaderboard");
            if (lbScreen && !lbScreen.classList.contains("hidden")) {
                this.renderLeaderboardUI();
            }
        } catch (e) {}
    }

    async syncLiveCloudLeaderboard() {
        if (this._devAct2Override === true && !this.isInternalLeaderboardMode()) return;
        const baseUrl = this.getFirebaseRtdbLeaderboardUrl();
        const myUid = this.getOrCreateCloudPlayerUid();
        const myMetrics = this.getPlayerLeaderboardMetrics();
        if (myMetrics.progress <= 0 && (Number(this.totalCampaignScore) || 0) <= 0) {
            return;
        }
        const avObj = (typeof PROFILE_AVATARS !== "undefined" && PROFILE_AVATARS.find((a) => a.id === this.selectedAvatarId)) || { icon: "⚔️" };
        const heroObj = (typeof HERO_CHARACTERS_CATALOG !== "undefined" && HERO_CHARACTERS_CATALOG.find((h) => h.id === this.equippedHeroChar)) || { title: "Siber Gölge Şövalye" };
        const myDisplayName = (this.playGamesPlayerName && this.playGamesPlayerName.trim().length > 0)
            ? this.playGamesPlayerName.trim()
            : (this.playerName || "Gölge Şövalye");

        const myEntry = {
            playerId: myUid,
            name: String(myDisplayName).slice(0, 32),
            avatar: String(avObj.icon || "⚔️").slice(0, 8),
            heroTitle: String(heroObj.title || heroObj.name || "Siber Gölge Şövalye").slice(0, 40),
            country: "🇹🇷",
            weeklyActive: true,
            score: Math.max(0, Math.round(Number(myMetrics.score) || 0)),
            progress: Math.max(0, Math.min(200, Math.round(Number(myMetrics.progress) || 0))),
            emerald: Math.max(0, Math.round(Number(myMetrics.emerald) || 0)),
            speedrun: Math.max(4000, Math.round(Number(myMetrics.speedrun) || 999999)),
            act2Unlocked: Boolean(this.act2Unlocked || (Number(myMetrics.progress) || 0) > 100),
            track: this.isInternalLeaderboardMode() ? "internal" : "production",
            updatedAt: Date.now()
        };

        try {
            // Write ONLY this player's own node in Firebase RTDB so devices/accounts never overwrite each other!
            await fetch(`${baseUrl}/${encodeURIComponent(myUid)}.json`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(myEntry)
            });
            let staleLocalUid = "";
            try {
                staleLocalUid = String(localStorage.getItem("marinext2100_player_uid_v5") || "").replace(/[^a-zA-Z0-9_-]/g, "_");
            } catch (e) {}
            if (myUid.startsWith("pg_") && staleLocalUid && staleLocalUid.startsWith("p_") && staleLocalUid !== myUid) {
                fetch(`${baseUrl}/${encodeURIComponent(staleLocalUid)}.json`, { method: "DELETE" }).catch(() => {});
            }
            await this.fetchLiveCloudLeaderboard();
        } catch (e) {}
    }

    getLeaderboardCompetitors(category = "score", scope = "global") {
        // SADECE MARINEXT 2100 GERÇEK OYUNCULARI (Firebase RTDB Bireysel Düğüm + Google Play Games Birleşimi)
        const entries = [];
        const entriesByKey = new Map();
        const myUid = this.getOrCreateCloudPlayerUid();
        const myPgNorm = this.playGamesPlayerId
            ? ("pg_" + String(this.playGamesPlayerId).trim().replace(/[^a-zA-Z0-9_-]/g, "_"))
            : "";
        let localUid = "";
        try {
            localUid = (localStorage.getItem("marinext2100_player_uid_v5") || "").replace(/[^a-zA-Z0-9_-]/g, "_");
        } catch (e) {}

        const myMetrics = this.getPlayerLeaderboardMetrics();
        const avObj = (typeof PROFILE_AVATARS !== "undefined" && PROFILE_AVATARS.find((a) => a.id === this.selectedAvatarId)) || { icon: "⚔️" };
        const heroObj = (typeof HERO_CHARACTERS_CATALOG !== "undefined" && HERO_CHARACTERS_CATALOG.find((h) => h.id === this.equippedHeroChar)) || { id: "default", title: "Siber Gölge Şövalye" };
        const localizeLbHeroTitle = (rawTitle) => {
            const raw = String(rawTitle || "").trim();
            if (typeof HERO_CHARACTERS_CATALOG !== "undefined") {
                const match = HERO_CHARACTERS_CATALOG.find((h) => h.title === raw || h.title.startsWith(raw) || raw.startsWith(h.title.slice(0, 14)));
                if (match && typeof window.getLocalizedHeroItem === "function") {
                    return window.getLocalizedHeroItem(match, this.lang).title;
                }
            }
            if (typeof window.translateMarinextGameText === "function" && raw) {
                return window.translateMarinextGameText(raw, this.lang);
            }
            return raw;
        };
        const myLocalizedHeroTitle = (window.getLocalizedHeroItem ? window.getLocalizedHeroItem(heroObj, this.lang) : heroObj).title || "Siber Gölge Şövalye";
        const myDisplayName = (this.playGamesPlayerName && this.playGamesPlayerName.trim().length > 0)
            ? this.playGamesPlayerName.trim()
            : (this.playerName || "Gölge Şövalye");
        const myNormName = myDisplayName.toLowerCase();

        const isMeEntry = (r) => {
            const pid = r.playerId ? String(r.playerId).trim() : "";
            const normName = String(r.name || "").trim().toLowerCase();
            if (pid && (pid === myUid || pid === localUid || (this.playGamesPlayerId && (pid === this.playGamesPlayerId || pid === myPgNorm)))) {
                return true;
            }
            return normName && normName === myNormName;
        };

        // 1. Ingest authoritative per-player Firebase RTDB entries first (prioritize verified pg_ accounts & newest updatedAt)
        const rtdbList = (Array.isArray(this.cloudLeaderboardEntries) ? [...this.cloudLeaderboardEntries] : []).sort((a, b) => {
            const aIsPg = String((a && a.playerId) || "").startsWith("pg_") ? 1 : 0;
            const bIsPg = String((b && b.playerId) || "").startsWith("pg_") ? 1 : 0;
            if (bIsPg !== aIsPg) return bIsPg - aIsPg;
            return Number((b && b.updatedAt) || 0) - Number((a && a.updatedAt) || 0);
        });
        for (const r of rtdbList) {
            if (!r || !r.name || isMeEntry(r)) continue;
            const pid = String(r.playerId || "").trim();
            const normName = String(r.name).trim().toLowerCase();
            const dedupKey = pid || normName;
            if (entriesByKey.has(dedupKey) || entriesByKey.has("name:" + normName)) continue;

            const item = {
                isMe: false,
                fromRtdb: true,
                playerId: pid,
                name: String(r.name).slice(0, 32),
                avatar: r.avatar || "🎮",
                heroTitle: localizeLbHeroTitle(r.heroTitle || "Marinext 2100 Oyuncusu"),
                country: r.country || "🇹🇷",
                weeklyActive: r.weeklyActive !== false,
                isFriend: Boolean(r.isFriend),
                score: Math.max(0, Number(r.score) || 0),
                progress: Math.max(0, Math.min(200, Number(r.progress) || 0)),
                emerald: Math.max(0, Number(r.emerald) || 0),
                speedrun: Math.max(4000, Number(r.speedrun) || 999999)
            };
            entries.push(item);
            entriesByKey.set(dedupKey, item);
            entriesByKey.set("name:" + normName, item);
        }

        // 2. Merge Play Games entries ONLY in non-internal modes (match existing RTDB rows without letting stale monotonic PG scores overwrite healed RTDB values)
        if (!this.isInternalLeaderboardMode()) {
            const pgList = Array.isArray(this.realPlayGamesLeaderboardEntries) ? this.realPlayGamesLeaderboardEntries : [];
            for (const pg of pgList) {
                if (!pg || !pg.name || isMeEntry(pg)) continue;
                const rawPid = String(pg.playerId || "").trim();
                const pgKey = rawPid ? ("pg_" + rawPid.replace(/[^a-zA-Z0-9_-]/g, "_")) : "";
                const normName = String(pg.name).trim().toLowerCase();
                const existing = (pgKey && entriesByKey.get(pgKey)) || (rawPid && entriesByKey.get(rawPid)) || entriesByKey.get("name:" + normName);
                if (existing) {
                    if (pg.isFriend) existing.isFriend = true;
                    continue;
                }
                const pgProg = Number(pg.progress) >= 0 ? Math.min(200, Number(pg.progress)) : 0;
                const pgScore = Math.max(0, Number(pg.score) || 0);
                if (pgProg <= 0 && pgScore <= 10000) continue;
                const dedupKey = pgKey || ("name:" + normName);
                const item = {
                    isMe: false,
                    fromRtdb: false,
                    playerId: pgKey || rawPid,
                    name: String(pg.name).slice(0, 32),
                    avatar: pg.avatar || "🎮",
                    heroTitle: localizeLbHeroTitle(pg.heroTitle || "Google Play Games Oyuncusu"),
                    country: pg.country || "🇹🇷",
                    weeklyActive: true,
                    isFriend: Boolean(pg.isFriend),
                    score: pgScore,
                    progress: pgProg,
                    emerald: Number(pg.emerald) >= 0 ? Number(pg.emerald) : 0,
                    speedrun: Math.max(4000, Number(pg.speedrun) || 999999)
                };
                entries.push(item);
                entriesByKey.set(dedupKey, item);
                entriesByKey.set("name:" + normName, item);
            }
        }

        // Apply scope filter AFTER deduplicating/merging
        const filteredEntries = entries.filter((item) => {
            if (scope === "tr" && item.country !== "🇹🇷") return false;
            if (scope === "friends" && !item.isFriend) return false;
            if (scope === "weekly" && item.weeklyActive === false) return false;
            return true;
        });

        // Mevcut gerçek oyuncunun kendi canlı profili
        filteredEntries.push({
            isMe: true,
            name: myDisplayName,
            avatar: avObj.icon || "⚔️",
            heroTitle: myLocalizedHeroTitle,
            country: "🇹🇷",
            score: myMetrics.score,
            progress: myMetrics.progress,
            emerald: myMetrics.emerald,
            speedrun: myMetrics.speedrun
        });

        filteredEntries.sort((a, b) => {
            if (category === "speedrun") {
                return a.speedrun - b.speedrun; // Lower time is better!
            }
            return (b[category] || 0) - (a[category] || 0);
        });

        return filteredEntries.map((item, idx) => ({
            ...item,
            rank: idx + 1
        }));
    }

    formatLeaderboardMetricValue(entry, category = "score") {
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        if (category === "progress") {
            const prog = Number(entry.progress) || 0;
            const bosses = Math.floor(Math.min(100, prog) / 5) + Math.floor(Math.max(0, prog - 100) / 10);
            if (prog > 100) {
                const baseTxt = t("lbMetricProgress", { prog, bosses }) || `Bölüm ${prog}/150 • ${bosses} Boss`;
                return `${baseTxt.replace("/100", "/150")} 🌌`;
            }
            return t("lbMetricProgress", { prog, bosses }) || `Bölüm ${prog}/100 • ${bosses} Boss`;
        }
        if (category === "emerald") {
            const val = (entry.emerald || 0).toLocaleString();
            return t("lbMetricEmerald", { val }) || `${val} ❖ Hazine Puanı`;
        }
        if (category === "speedrun") {
            if (!entry.speedrun || entry.speedrun >= 999000) {
                return t("lbMetricNoRecord") || "⏱️ Henüz Rekor Yok";
            }
            const sec = ((entry.speedrun || 25000) / 1000).toFixed(2);
            return t("lbMetricSec", { sec }) || `⚡ ${sec} sn`;
        }
        const val = (entry.score || 0).toLocaleString();
        return t("lbMetricPoints", { val }) || `${val} Puan`;
    }

    getLeagueInfoByRank(rank) {
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        if (rank === 1) return { id: "imperial", label: t("lbLeagueImperial") || "👑 İMPARATORLUK ŞAMPİYONU (#1)", rewardCoins: 120, rewardEmeralds: 25 };
        if (rank <= 3) return { id: "grandmaster", label: t("lbLeagueGrandmaster") || "💎 BÜYÜK ÜSTAT LİGİ (İLK 3)", rewardCoins: 80, rewardEmeralds: 15 };
        if (rank <= 7) return { id: "diamond", label: t("lbLeagueDiamond") || "💠 ELMAS LİG (İLK 7)", rewardCoins: 50, rewardEmeralds: 10 };
        if (rank <= 12) return { id: "gold", label: t("lbLeagueGold") || "🥇 ALTIN LİG (İLK 12)", rewardCoins: 35, rewardEmeralds: 7 };
        return { id: "silver", label: t("lbLeagueSilver") || "🥈 GÜMÜŞ LİG", rewardCoins: 20, rewardEmeralds: 4 };
    }

    openLeaderboardModal() {
        this.fetchLiveCloudLeaderboard();
        this.syncLeaderboardToPlayGames();
        if (!this.isInternalLeaderboardMode() && window.MarinextCloudBridge && typeof window.MarinextCloudBridge.refreshPlayGamesLeaderboards === "function") {
            try {
                window.MarinextCloudBridge.refreshPlayGamesLeaderboards();
            } catch (e) {}
        }
        this.renderLeaderboardUI();
        const modal = document.getElementById("screen-leaderboard");
        if (modal) modal.classList.remove("hidden");
    }

    renderLeaderboardUI() {
        const cat = this.activeLbCategory || "score";
        const scope = this.activeLbScope || "global";
        const list = this.getLeaderboardCompetitors(cat, scope);
        const me = list.find((e) => e.isMe) || list[list.length - 1];
        const league = this.getLeagueInfoByRank(me.rank);
        const myMetrics = this.getPlayerLeaderboardMetrics();
        const eligibleForReward = myMetrics.progress >= 1 || myMetrics.score >= 1000;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

        const badgeEl = document.getElementById("lb-league-badge");
        if (badgeEl) badgeEl.textContent = league.label;

        const scopeLabel = scope === "tr"
            ? (t("lbScopeTr") || "🇹🇷 Türkiye İlk 25")
            : (scope === "weekly"
                ? (t("lbScopeWeekly") || "🔥 Haftalık Sezon")
                : (scope === "friends" ? (t("lbScopeFriends") || "👥 Arkadaşlar") : (t("lbScopeGlobal") || "🌍 Küresel")));
        const syncEl = document.getElementById("lb-sync-status");
        if (syncEl) {
            if (this.isInternalLeaderboardMode()) {
                syncEl.style.color = "#ffd166";
                syncEl.textContent = t("lbSyncInternal", { scope: scopeLabel, count: list.length })
                    || `🧪 DAHİLİ TEST TABLOSU (İzole) • ${scopeLabel} • ${list.length} Test Oyuncusu (Genel Sıralamadan Bağımsız)`;
            } else {
                syncEl.style.color = "#06d6a0";
                syncEl.textContent = this.playGamesAuthed
                    ? (t("lbSyncConnected", { scope: scopeLabel, count: list.length, name: this.playGamesPlayerName || this.playerName }) ||
                        `● ${scopeLabel} • Canlı Çok-Oyunculu Sıralama (${list.length} Gerçek Oyuncu) • Play Games Bağlı (${this.playGamesPlayerName || this.playerName})`)
                    : (t("lbSyncActive", { scope: scopeLabel, count: list.length }) ||
                        `● ${scopeLabel} • Canlı Çok-Oyunculu Sıralama (${list.length} Gerçek Oyuncu • Anlık Bulut Senkronu Aktif)`);
            }
        }

        const youBadge = t("lbYouBadge") || "SEN";
        const emptySlot = t("lbEmptyPodium") || "BOŞ KÜRSÜ";
        const waitChamp = t("lbWaitingChampion") || "Yeni Şampiyon Bekleniyor";
        const startClaim = t("lbStartAndClaim") || "Oynamaya başla ve yerleş!";
        const heroPrefix = t("lbHeroLabel") || "Kahraman";

        // 1. Render Top 3 Podium (with clean placeholders if fewer than 3 real players)
        const podiumContainer = document.getElementById("lb-podium-container");
        if (podiumContainer) {
            podiumContainer.innerHTML = "";
            const medals = ["🥇 1.", "🥈 2.", "🥉 3."];
            for (let idx = 0; idx < 3; idx++) {
                const entry = list[idx];
                const card = document.createElement("div");
                card.className = `lb-podium-card rank-${idx + 1}`;
                if (entry) {
                    card.innerHTML = `
                        <div class="lb-avatar-box" style="width:36px;height:36px;font-size:20px;border-color:#ffd166;">${entry.avatar}</div>
                        <div style="min-width:0;flex:1;">
                            <div style="font-size:11px;font-weight:900;color:#ffd166;">${medals[idx]} ${entry.country} ${entry.isMe ? `• ${youBadge}` : ""}</div>
                            <div style="font-size:13px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${entry.name}</div>
                            <div style="font-size:11.5px;font-weight:800;color:#06d6a0;">${this.formatLeaderboardMetricValue(entry, cat)}</div>
                        </div>
                    `;
                } else {
                    card.style.opacity = "0.55";
                    card.innerHTML = `
                        <div class="lb-avatar-box" style="width:36px;height:36px;font-size:18px;border-color:rgba(255,255,255,0.2);">⏳</div>
                        <div style="min-width:0;flex:1;">
                            <div style="font-size:11px;font-weight:900;color:#94a3b8;">${medals[idx]} ${emptySlot}</div>
                            <div style="font-size:12px;font-weight:700;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${waitChamp}</div>
                            <div style="font-size:10.5px;font-weight:700;color:#64748b;">${startClaim}</div>
                        </div>
                    `;
                }
                podiumContainer.appendChild(card);
            }
        }

        // 2. Render Full Rankings List (Only Real Players of Marinext 2100)
        const rowsContainer = document.getElementById("lb-rows-container");
        if (rowsContainer) {
            rowsContainer.innerHTML = "";
            if (scope === "friends" && list.length <= 1) {
                const emptyFriendsBox = document.createElement("div");
                emptyFriendsBox.style.cssText = "background:rgba(0,242,254,0.08); border:1.5px dashed rgba(0,242,254,0.4); border-radius:12px; padding:18px 16px; text-align:center; color:#cbd5e1; margin:8px 0;";
                emptyFriendsBox.innerHTML = `
                    <div style="font-size:32px; margin-bottom:6px;">👥</div>
                    <div style="font-size:14px; font-weight:800; color:#ffd166; margin-bottom:4px;">${t("lbFriendsEmptyTitle") || "Google Play Games Arkadaş Sıralaması"}</div>
                    <div style="font-size:12px; line-height:1.5; color:#94a3b8; max-width:440px; margin:0 auto 12px auto;">
                        ${t("lbFriendsEmptyDesc") || "Sıralamada henüz Marinext 2100 oynayan bir Play Games arkadaşınız görünmüyor. Google Play Games üzerinden arkadaşlarınızı ekleyerek anlık skorlarınızı karşılaştırabilir ve zirve için yarışabilirsiniz!"}
                    </div>
                    <button type="button" id="btn-empty-friends-action" class="secondary-btn" style="padding:8px 16px; font-size:12.5px; font-weight:800; border-color:#06d6a0; color:#06d6a0; background:rgba(6,214,160,0.12); cursor:pointer;">
                        ${t("lbFriendsEmptyBtn") || "🎮 Play Games Resmi Sıralama Ekranını Aç"}
                    </button>
                `;
                rowsContainer.appendChild(emptyFriendsBox);
                const actBtn = emptyFriendsBox.querySelector("#btn-empty-friends-action");
                if (actBtn) {
                    actBtn.onclick = () => this.openOfficialPlayGamesLeaderboard();
                }
            }
            list.forEach((entry) => {
                const row = document.createElement("div");
                row.className = `lb-row ${entry.isMe ? "is-me" : ""}`;
                const rankIcon = entry.rank === 1 ? "🥇" : (entry.rank === 2 ? "🥈" : (entry.rank === 3 ? "🥉" : `#${entry.rank}`));
                row.innerHTML = `
                    <div style="display:flex;align-items:center;gap:9px;min-width:0;">
                        <div class="lb-rank-badge ${entry.rank <= 3 ? "player-rank" : ""}">${rankIcon}</div>
                        <div class="lb-avatar-box">${entry.avatar}</div>
                        <div style="min-width:0;">
                            <div style="font-weight:800;color:#fff;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                                ${entry.country} ${entry.name}
                                ${entry.isMe ? `<span style="background:#00f2fe;color:#041418;font-size:9.5px;font-weight:900;padding:1px 5px;border-radius:99px;margin-left:4px;">${youBadge}</span>` : ""}
                            </div>
                            <div style="font-size:10.5px;color:#94a3b8;">${heroPrefix.replace(/[:：]\s*$/, "")}: ${entry.heroTitle}</div>
                        </div>
                    </div>
                    <div style="font-weight:900;color:${entry.isMe ? "#00f2fe" : "#ffd166"};font-size:13px;text-align:right;flex-shrink:0;">
                        ${this.formatLeaderboardMetricValue(entry, cat)}
                    </div>
                `;
                rowsContainer.appendChild(row);
            });
            const infoRow = document.createElement("div");
            infoRow.style.cssText = "padding:8px 12px;margin-top:4px;border-radius:10px;background:rgba(0,242,254,0.06);border:1px dashed rgba(0,242,254,0.28);font-size:11px;color:#94a3b8;text-align:center;";
            infoRow.innerHTML = t("lbLiveBanner") || "🎮 <strong>Canlı Çok-Oyunculu Sıralama:</strong> Bölüm, kayıt noktası (checkpoint) ve puan geçildikçe tüm gerçek oyuncuların skorları anlık olarak bulut tablosuna ve Google Play Games'e senkronize edilir.";
            rowsContainer.appendChild(infoRow);
        }

        // 3. Update Sticky Player Footer
        const myRankEl = document.getElementById("lb-my-rank-num");
        if (myRankEl) myRankEl.textContent = `#${me.rank}`;
        const myAvEl = document.getElementById("lb-my-avatar");
        if (myAvEl) myAvEl.textContent = me.avatar;
        const myNameEl = document.getElementById("lb-my-name");
        if (myNameEl) myNameEl.textContent = me.name;
        const myScoreEl = document.getElementById("lb-my-score-val");
        if (myScoreEl) myScoreEl.textContent = this.formatLeaderboardMetricValue(me, cat);

        const targetHintEl = document.getElementById("lb-my-target-hint");
        if (targetHintEl) {
            if (!eligibleForReward) {
                targetHintEl.textContent = t("lbTargetLocked") || "🎯 Lig ödülünü açmak için en az 1 bölüm tamamla veya 1.000 puana ulaş!";
            } else if (me.rank > 1) {
                const above = list[me.rank - 2];
                if (cat === "speedrun") {
                    const diffSec = Math.max(0.05, (me.speedrun - above.speedrun) / 1000).toFixed(2);
                    targetHintEl.textContent = t("lbTargetSpeed", { rank: me.rank - 1, name: above.name, sec: diffSec }) || `Hedef #${me.rank - 1} (${above.name}): ${diffSec} sn daha hızlı bitir!`;
                } else {
                    const diff = Math.max(1, (above[cat] || 0) - (me[cat] || 0) + 1);
                    targetHintEl.textContent = t("lbTargetDiff", { rank: me.rank - 1, name: above.name, diff: diff.toLocaleString() }) || `Hedef #${me.rank - 1} (${above.name}): +${diff.toLocaleString()} fark kaldı!`;
                }
            } else {
                targetHintEl.textContent = t("lbTargetTop1") || "👑 Zirvedesin! Aktif sıralamada 1. sıradasın!";
            }
        }

        const rewardBtn = document.getElementById("btn-claim-lb-reward");
        if (rewardBtn) {
            const rewardKey = `${cat}_${league.id}`;
            const alreadyClaimed = Array.isArray(this.claimedLbLeagues) && this.claimedLbLeagues.includes(rewardKey);
            if (alreadyClaimed) {
                rewardBtn.textContent = t("lbRewardClaimed") || "✓ Lig Ödülü Alındı";
                rewardBtn.style.opacity = "0.65";
            } else if (!eligibleForReward) {
                rewardBtn.textContent = t("lbRewardLocked") || "🔒 Ödül İçin 1 Bölüm Bitir";
                rewardBtn.style.opacity = "0.75";
            } else {
                rewardBtn.textContent = t("lbRewardClaimBtn", { coins: league.rewardCoins, emeralds: league.rewardEmeralds }) || `🎁 Ödül Al (+${league.rewardCoins}✪ +${league.rewardEmeralds}❖)`;
                rewardBtn.style.opacity = "1";
            }
        }
    }

    claimLeaderboardLeagueReward() {
        const cat = this.activeLbCategory || "score";
        const scope = this.activeLbScope || "global";
        const list = this.getLeaderboardCompetitors(cat, scope);
        const me = list.find((e) => e.isMe) || list[list.length - 1];
        const league = this.getLeagueInfoByRank(me.rank);
        const rewardKey = `${cat}_${league.id}`;
        const myMetrics = this.getPlayerLeaderboardMetrics();
        const eligibleForReward = myMetrics.progress >= 1 || myMetrics.score >= 1000;
        const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);

        if (!eligibleForReward) {
            window.sfx.blockHit();
            const syncEl = document.getElementById("lb-sync-status");
            if (syncEl) {
                syncEl.style.color = "#ffd166";
                syncEl.textContent = trTxt("🎯 Lig ödülünü alabilmek için önce en az 1 bölümü zaferle tamamlamalısın!");
            }
            return;
        }

        if (!Array.isArray(this.claimedLbLeagues)) this.claimedLbLeagues = [];
        if (this.claimedLbLeagues.includes(rewardKey)) {
            window.sfx.blockHit();
            const syncEl = document.getElementById("lb-sync-status");
            if (syncEl) {
                syncEl.style.color = "#ffd166";
                syncEl.textContent = trTxt("ℹ️ Bu lig kademesinin ödülünü zaten aldın! Sıralamanı yükselterek yeni lig ödülünü açabilirsin.");
            }
            return;
        }

        this.claimedLbLeagues.push(rewardKey);
        this.addGoldCoins(league.rewardCoins, true);
        this.addEmeralds(league.rewardEmeralds, true);
        this.saveProgress();
        window.sfx.victory();
        const syncEl = document.getElementById("lb-sync-status");
        if (syncEl) {
            syncEl.style.color = "#06d6a0";
            const rewardClaimedMsgMap = {
                tr: `🎉 Tebrikler! ${league.label} ödülü (+${league.rewardCoins} ✪ Coin & +${league.rewardEmeralds} ❖ Zümrüt) hesabına eklendi!`,
                en: `🎉 Congratulations! ${league.label} reward (+${league.rewardCoins} ✪ Coins & +${league.rewardEmeralds} ❖ Emeralds) credited!`,
                ko: `🎉 축하합니다! ${league.label} 보상 (+${league.rewardCoins} ✪ 코인 & +${league.rewardEmeralds} ❖ 에메랄드) 지급 완료!`,
                ja: `🎉 おめでとう！${league.label} 報酬（+${league.rewardCoins} ✪ コイン＆+${league.rewardEmeralds} ❖ エメラルド）を獲得しました！`,
                zh: `🎉 恭喜！${league.label} 奖励（+${league.rewardCoins} ✪ 金币 & +${league.rewardEmeralds} ❖ 翡翠）已到账！`,
                ru: `🎉 Поздравляем! Награда ${league.label} (+${league.rewardCoins} ✪ монет и +${league.rewardEmeralds} ❖ изумрудов) начислена!`,
                es: `🎉 ¡Felicidades! Recompensa de ${league.label} (+${league.rewardCoins} ✪ Monedas y +${league.rewardEmeralds} ❖ Esmeraldas) añadida.`,
                fr: `🎉 Félicitations ! Récompense ${league.label} (+${league.rewardCoins} ✪ Pièces & +${league.rewardEmeralds} ❖ Émeraudes) ajoutée !`,
                it: `🎉 Complimenti! Premio ${league.label} (+${league.rewardCoins} ✪ Monete e +${league.rewardEmeralds} ❖ Smeraldi) accreditato!`
            };
            syncEl.textContent = rewardClaimedMsgMap[this.lang] || rewardClaimedMsgMap.en;
        }
        this.renderLeaderboardUI();
        this.updateMapUI();
    }

    syncLeaderboardToPlayGames() {
        this.syncLiveCloudLeaderboard();
        if (this.isInternalLeaderboardMode() || this._devAct2Override) return;
        if (!window.MarinextCloudBridge || typeof window.MarinextCloudBridge.submitLeaderboardScores !== "function") return;
        try {
            const m = this.getPlayerLeaderboardMetrics();
            window.MarinextCloudBridge.submitLeaderboardScores(
                Math.max(0, Number(m.score) || 0),
                Math.max(0, Number(m.progress) || 0),
                Math.max(0, Number(m.emerald) || 0),
                Number(m.speedrun) || 25000
            );
        } catch (e) {}
    }

    openOfficialPlayGamesLeaderboard() {
        const syncEl = document.getElementById("lb-sync-status");
        const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);
        if (this.isInternalLeaderboardMode()) {
            this.syncLiveCloudLeaderboard();
            const msg = trTxt("🧪 Dahili Test (internal) kanalındaki skorlar adalet için genel Google Play Games tablosundan izole edilmiştir; tüm test skorları yukarıdaki izole listede görünür.");
            if (syncEl) {
                syncEl.style.color = "#ffd166";
                syncEl.textContent = msg;
            }
            this.showQuickToast(msg, "#ffd166", 4200);
            return;
        }
        this.syncLeaderboardToPlayGames();
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.showPlayGamesLeaderboards === "function") {
            try {
                if (syncEl) {
                    syncEl.style.color = "#06d6a0";
                    syncEl.textContent = trTxt("🎮 Google Play Games Resmi Sıralama Tablosu açılıyor ve skorlarınız senkronize ediliyor...");
                }
                window.MarinextCloudBridge.showPlayGamesLeaderboards(this.activeLbCategory || "score");
                return;
            } catch (e) {}
        }
        if (syncEl) {
            syncEl.style.color = "#ffd166";
            syncEl.textContent = trTxt("ℹ️ Google Play Games resmi penceresi Android cihazlarda Play Games uygulaması üzerinden açılır. Skorunuz canlı tabloda güncellendi!");
        }
    }

    isNativeAndroid() {
        return Boolean(
            window.Capacitor &&
            typeof window.Capacitor.isNativePlatform === "function" &&
            window.Capacitor.isNativePlatform()
        );
    }

    async preloadRewardedAd() {
        if (this.isAndroidTvMode() || this.hasVipPass()) return;
        if (this._rewardedAdPreloaded) return;
        if (this._rewardedAdPreloading && this._rewardedPreloadPromise) return this._rewardedPreloadPromise;
        const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
        if (!capAdMob || typeof capAdMob.prepareRewardVideoAd !== "function") return;
        this._rewardedAdPreloading = true;
        this._rewardedPreloadPromise = (async () => {
            try {
                await this._ensureAdMobReady(false);
                const isTesting = this.isAdTestingActive();
                await capAdMob.prepareRewardVideoAd({
                    adId: this.getRewardedAdUnitId(),
                    isTesting: isTesting,
                    npa: Boolean(!this.personalizedAds || this._forceChildSafeAdConfig)
                });
                this._rewardedAdPreloaded = true;
            } catch (e) {
                this._rewardedAdPreloaded = false;
            } finally {
                this._rewardedAdPreloading = false;
            }
        })();
        return this._rewardedPreloadPromise;
    }

    async showRewardedAd(adTitle, adRewardDesc, onRewardGranted, opts = {}) {
        if (this.isAndroidTvMode()) return;
        const allowDevTest = Boolean(opts && opts.allowDevTest);
        if (this.hasVipPass() && !allowDevTest) {
            if (typeof onRewardGranted === "function") {
                try { onRewardGranted(); } catch (e) {}
            }
            return;
        }
        if (this._adRequestInFlight) return;
        this._adRequestInFlight = true;
        this._adActivityShowing = true;
        this.isAdPaused = true;
        this.resetInputs();
        if (window.sfx && typeof window.sfx.pauseForAd === "function") {
            window.sfx.pauseForAd();
        }
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");

        // Instant visual feedback on single tap (prevents user feeling they need to click 2-3 times!)
        const activeAdButtons = [
            document.getElementById("btn-ad-revive"),
            document.getElementById("btn-ad-time-ext"),
            document.getElementById("btn-ad-double"),
            document.getElementById("btn-ad-boss-powerup"),
            document.getElementById("btn-insuff-watch-ad"),
            document.getElementById("btn-ad-chest-char"),
            document.getElementById("btn-ad-chest-cust"),
            document.getElementById("btn-test-ad")
        ].filter((b) => b && !b.classList.contains("hidden"));
        const placementKey = (opts && opts.placement) || "reward";

        const savedBtnStates = activeAdButtons.map((b) => ({
            el: b,
            html: b.innerHTML,
            disabled: b.disabled,
            opacity: b.style.opacity
        }));

        const loadingText = t("adLoadingBtn") || "⏳ Reklam Yükleniyor, Lütfen Bekleyin...";
        const openingText = t("adOpeningBtn") || "📺 Reklam Açılıyor...";

        activeAdButtons.forEach((b) => {
            b.disabled = true;
            b.style.opacity = "0.85";
            b.innerHTML = loadingText;
        });

        const restoreButtons = () => {
            savedBtnStates.forEach((s) => {
                if (s.el) {
                    s.el.disabled = false;
                    s.el.style.opacity = s.opacity || "1";
                    s.el.innerHTML = s.html;
                }
            });
            this.clearAdPauseState();
        };

        const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
        if (capAdMob && typeof capAdMob.prepareRewardVideoAd === "function") {
            let dismissListener = null;
            let rewardListener = null;
            let failedToShowListener = null;
            let adCleanedUp = false;

            const cleanupListeners = async () => {
                if (adCleanedUp) return;
                adCleanedUp = true;
                if (dismissListener && typeof dismissListener.remove === "function") {
                    try { await dismissListener.remove(); } catch (e) {}
                }
                if (rewardListener && typeof rewardListener.remove === "function") {
                    try { await rewardListener.remove(); } catch (e) {}
                }
                if (failedToShowListener && typeof failedToShowListener.remove === "function") {
                    try { await failedToShowListener.remove(); } catch (e) {}
                }
            };

            const isTesting = this.isAdTestingActive();
            let adSessionCompleted = false;
            let finalRewardEarned = null;
            let adFailedToShow = false;
            let adFailedReason = "";
            let adFailedCode = "";
            try {
                await this._ensureAdMobReady(allowDevTest);
                if (window.sfx && typeof window.sfx.pauseForAd === "function") {
                    window.sfx.pauseForAd();
                }
                if (!this._rewardedAdPreloaded && this._rewardedAdPreloading && this._rewardedPreloadPromise) {
                    try { await this._awaitWithTimeout(this._rewardedPreloadPromise, 4500); } catch (preErr) {}
                }
                if (!this._rewardedAdPreloaded) {
                    try {
                        await capAdMob.prepareRewardVideoAd({
                            adId: this.getRewardedAdUnitId(),
                            isTesting: isTesting,
                            npa: Boolean(!this.personalizedAds || this._forceChildSafeAdConfig)
                        });
                    } catch (firstErr) {
                        await new Promise((r) => setTimeout(r, 1000));
                        try {
                            await capAdMob.initialize(this.getAdMobInitOptions(isTesting, true));
                            await new Promise((r) => setTimeout(r, 450));
                        } catch (reinitErr) {}
                        await capAdMob.prepareRewardVideoAd({
                            adId: this.getRewardedAdUnitId(),
                            isTesting: isTesting,
                            npa: true
                        });
                        this._forceChildSafeAdConfig = true;
                    }
                }
                this._rewardedAdPreloaded = false;
                activeAdButtons.forEach((b) => {
                    b.innerHTML = openingText;
                });

                let rewardEarned = null;

                // Robust event-driven promise race: guarantees completion whether user watches, skips or closes early
                await new Promise(async (resolve) => {
                    let watchdogTimer = null;
                    let settled = false;
                    const settle = (reward) => {
                        if (settled) return;
                        settled = true;
                        if (watchdogTimer) clearTimeout(watchdogTimer);
                        if (reward && !rewardEarned) rewardEarned = reward;
                        resolve();
                    };

                    try {
                        if (typeof capAdMob.addListener === "function") {
                            dismissListener = await capAdMob.addListener("onRewardedVideoAdDismissed", () => {
                                settle(null);
                            });
                            rewardListener = await capAdMob.addListener("onRewardedVideoAdReward", (r) => {
                                rewardEarned = r || { amount: 1 };
                            });
                            failedToShowListener = await capAdMob.addListener("onRewardedVideoAdFailedToShow", (err) => {
                                adFailedToShow = true;
                                adFailedReason = "failed_to_show";
                                adFailedCode = String((err && (err.code || err.errorCode || err.message)) || "");
                                settle(null);
                            });
                        }
                    } catch (lErr) {}

                    // Safety watchdog: Max 70 seconds for any ad session to prevent infinite deadlocks
                    watchdogTimer = setTimeout(() => settle(null), 70000);

                    try {
                        capAdMob.showRewardVideoAd()
                            .then((res) => {
                                if (res) settle(res);
                            })
                            .catch((showErr) => {
                                adFailedToShow = true;
                                adFailedReason = "show_rejected";
                                adFailedCode = String((showErr && (showErr.code || showErr.message)) || "");
                                settle(null);
                            });
                    } catch (err) {
                        adFailedToShow = true;
                        adFailedReason = "show_throw";
                        adFailedCode = String((err && (err.code || err.message)) || "");
                        settle(null);
                    }
                });

                await cleanupListeners();
                await new Promise((r) => setTimeout(r, 200));

                restoreButtons();
                if (!this.hasVipPass()) {
                    setTimeout(() => this.preloadRewardedAd(), 800);
                }
                finalRewardEarned = rewardEarned;
                adSessionCompleted = true;
            } catch (e) {
                await cleanupListeners();
                this._rewardedAdPreloaded = false;
                restoreButtons();
                if (!this.hasVipPass()) {
                    setTimeout(() => this.preloadRewardedAd(), 1500);
                }
                if (this.isNativeAndroid()) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("ad_rewarded_failed", {
                            placement: placementKey,
                            reason: "prepare_or_load_error",
                            error_code: String((e && (e.code || e.errorCode || e.message)) || "err").slice(0, 40)
                        });
                    }
                    let unavailableMsg = t("adUnavailableAlert") || "Şu anda uygun video reklam yüklenemedi veya internet bağlantınız kapalı. Lütfen birkaç saniye sonra tekrar deneyin.";
                    if (isTesting) {
                        const rawErr = String((e && (e.message || e.errorMessage || e.code)) || e || "err").replace(/[\r\n]+/g, " ").trim().slice(0, 40);
                        let diagStr = "";
                        let gmsAvailShort = "na";
                        let initShort = "na";
                        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getAdDiagnosticsJson === "function") {
                            try {
                                const d = JSON.parse(window.MarinextCloudBridge.getAdDiagnosticsJson() || "{}");
                                const wvShort = d.webView ? String(d.webView).split(".").slice(0, 2).join(".") : "na";
                                const gmsShort = d.gms ? String(d.gms).slice(0, 8) : "na";
                                const hashShort = d.testHash ? String(d.testHash).slice(0, 6) : "none";
                                const gmsAvail = d.gmsAvail !== undefined ? d.gmsAvail : "na";
                                const sdkVer = d.sdkVer ? String(d.sdkVer).slice(0, 10) : "na";
                                const initState = d.initState ? String(d.initState).slice(0, 24) : "na";
                                const isTestDev = d.isTestDev !== undefined ? d.isTestDev : "na";
                                const utc = d.utc ? String(d.utc) : "na";
                                gmsAvailShort = String(gmsAvail);
                                initShort = initState;
                                diagStr = ` | ump:${this._lastUmpStatus || "none"} | gmsAvail:${gmsAvail} | sdk:${sdkVer} | init:${initState} | td:${isTestDev} | utc:${utc} | wv:${wvShort} | gms:${gmsShort} | dev:${hashShort}`;
                            } catch (diagErr) {}
                        }
                        unavailableMsg += ` [${rawErr} | ${this.getCurrentBuildTrack()}${diagStr}]`;
                        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.probeNativeAdError === "function") {
                            try {
                                window.onMarinextAdProbeResult = (probeJson) => {
                                    window.onMarinextAdProbeResult = null;
                                    try {
                                        const p = typeof probeJson === "string" ? JSON.parse(probeJson) : (probeJson || {});
                                        this.showQuickToast(
                                            `[PROBE rwd:${p.rwd || "na"} | int:${p.int || "na"} | testDev:${p.testDev} | utc:${p.utc || "na"} | gA:${gmsAvailShort} | init:${initShort}]`,
                                            "#f87171",
                                            12000
                                        );
                                    } catch (parseErr) {}
                                };
                                window.MarinextCloudBridge.probeNativeAdError();
                            } catch (probeErr) {}
                        }
                    }
                    this.showQuickToast(unavailableMsg, "#f87171", isTesting ? 8000 : 3400);
                    return;
                }
            }
            if (adSessionCompleted) {
                if (finalRewardEarned) {
                    this.lastRewardedAdTime = performance.now();
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent('ad_rewarded_watched', { placement: placementKey });
                    }
                    try {
                        if (typeof onRewardGranted === "function") {
                            onRewardGranted();
                        }
                    } catch (cbErr) {
                        console.error("Reward callback error:", cbErr);
                    }
                } else if (adFailedToShow) {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("ad_rewarded_failed", {
                            placement: placementKey,
                            reason: adFailedReason || "failed_to_show",
                            error_code: String(adFailedCode || "").slice(0, 40)
                        });
                    }
                    const unavail = t("adUnavailableAlert") || "Şu anda uygun video reklam yüklenemedi veya internet bağlantınız kapalı. Lütfen birkaç saniye sonra tekrar deneyin.";
                    this.showQuickToast(unavail, "#f87171", 3400);
                } else {
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("ad_rewarded_dismissed", { placement: placementKey });
                    }
                    // Ad was skipped or closed before completion: Inform player gracefully
                    const skippedMsg = t("adSkippedNotice") || "ℹ️ Ödülü kazanmak için video sonuna kadar izlenmelidir.";
                    this.showQuickToast(skippedMsg, "#ffd166");
                }
                return;
            }
        } else if (this.isNativeAndroid()) {
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("ad_rewarded_failed", {
                    placement: placementKey,
                    reason: "admob_plugin_missing",
                    error_code: ""
                });
            }
            restoreButtons();
            return;
        }

        savedBtnStates.forEach((s) => {
            if (s.el) {
                s.el.disabled = false;
                s.el.style.opacity = s.opacity || "1";
                s.el.innerHTML = s.html;
            }
        });
        this.clearAdPauseState();
        const insuffModal = document.getElementById("screen-insufficient-balance");
        if (insuffModal && !insuffModal.classList.contains("hidden")) {
            insuffModal.classList.add("hidden");
        }
        this.playInteractiveAdOverlay(t("adOverlayBadge") || "ÖDÜLLÜ BONUS VİDEO", "🎁", adTitle, adRewardDesc, 5, () => {
            this.lastRewardedAdTime = performance.now();
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent('ad_rewarded_watched', { placement: placementKey });
            }
            onRewardGranted();
        });
    }

    async checkSmartInterstitialOnVictory() {
        if (this.isAndroidTvMode()) return;
        const inExpiryGrace = Boolean(this._vipExpiryGraceUntil && performance.now() < this._vipExpiryGraceUntil);
        if (this.hasNoForcedAds() || inExpiryGrace) return;
        if (this._interstitialInFlight || this._adRequestInFlight) return;
        const myEpoch = this._victoryEpoch;
        const now = performance.now();
        const isTesting = this.isAdTestingActive();
        const reqLevels = isTesting ? 1 : ADMOB_CONFIG.interstitialEveryNLevels;
        if ((this.levelsCompletedSinceLastAd || 0) < reqLevels) return;
        if (this.lastInterstitialTime > 0 && (now - this.lastInterstitialTime) < (isTesting ? 30 : ADMOB_CONFIG.minSecondsBetweenInterstitials) * 1000) return;
        if (this.lastRewardedAdTime > 0 && (now - this.lastRewardedAdTime) < (isTesting ? 20 : ADMOB_CONFIG.skipInterstitialAfterRewardedSeconds) * 1000) return;

        const capAdMob = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
        if (capAdMob && typeof capAdMob.prepareInterstitial === "function") {
            let dismissedListener = null;
            let failedListener = null;
            let listenersCleaned = false;
            const cleanupListeners = async () => {
                if (listenersCleaned) return;
                listenersCleaned = true;
                if (dismissedListener && typeof dismissedListener.remove === "function") {
                    try { await dismissedListener.remove(); } catch (e) {}
                }
                if (failedListener && typeof failedListener.remove === "function") {
                    try { await failedListener.remove(); } catch (e) {}
                }
            };

            try {
                await this._ensureAdMobReady(false);
                await this._awaitWithTimeout(
                    capAdMob.prepareInterstitial({
                        adId: this.getInterstitialAdUnitId(),
                        isTesting: isTesting,
                        npa: Boolean(!this.personalizedAds || this._forceChildSafeAdConfig)
                    }),
                    8000
                );
                if (this.state !== "victory" || this._victoryEpoch !== myEpoch) {
                    return;
                }
                if (this.hasNoForcedAds() || (this._vipExpiryGraceUntil && performance.now() < this._vipExpiryGraceUntil) || this._adRequestInFlight) {
                    return;
                }

                this.levelsCompletedSinceLastAd = 0;
                this.lastInterstitialTime = performance.now();
                this._interstitialInFlight = true;
                this._adActivityShowing = true;
                this.isAdPaused = true;
                if (window.sfx && typeof window.sfx.pauseForAd === "function") {
                    window.sfx.pauseForAd();
                }

                await new Promise(async (resolve) => {
                    let watchdog = null;
                    let settled = false;
                    const settle = () => {
                        if (settled) return;
                        settled = true;
                        if (watchdog) clearTimeout(watchdog);
                        resolve();
                    };
                    try {
                        if (typeof capAdMob.addListener === "function") {
                            dismissedListener = await capAdMob.addListener("onInterstitialAdDismissed", settle);
                            failedListener = await capAdMob.addListener("onInterstitialAdFailedToShow", settle);
                        }
                    } catch (lErr) {}
                    watchdog = setTimeout(settle, 45000);
                    try {
                        const res = capAdMob.showInterstitial();
                        if (res && typeof res.then === "function") {
                            res.then(() => settle()).catch(() => settle());
                        } else {
                            settle();
                        }
                    } catch (showErr) {
                        settle();
                    }
                });

                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent('ad_interstitial_shown', { placement: 'victory' });
                }
                return;
            } catch (e) {
                if (this.isNativeAndroid()) {
                    return;
                }
            } finally {
                await cleanupListeners();
                this._interstitialInFlight = false;
                this.clearAdPauseState();
            }
        } else if (this.isNativeAndroid()) {
            this._interstitialInFlight = false;
            this.clearAdPauseState();
            return;
        }

        if (this.state !== "victory" || this._victoryEpoch !== myEpoch) {
            return;
        }
        if (this.hasNoForcedAds() || (this._vipExpiryGraceUntil && performance.now() < this._vipExpiryGraceUntil) || this._adRequestInFlight) {
            return;
        }
        this.levelsCompletedSinceLastAd = 0;
        this.lastInterstitialTime = performance.now();
        const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);
        this.playInteractiveAdOverlay(
            trTxt("BÖLÜM ARASI MOLA"),
            "📺",
            trTxt("Bölüm Sonu Kısa Mola"),
            trTxt("Kullanıcı dostu mod: Sadece 2 bölüm kazanıldığında 1 kez gösterilir!"),
            3,
            () => {}
        );
    }

    playInteractiveAdOverlay(badgeText, iconTxt, titleTxt, descTxt, seconds, onComplete) {
        const overlay = document.getElementById("screen-ad-overlay");
        const badgeEl = document.getElementById("ad-overlay-badge");
        const timerEl = document.getElementById("ad-overlay-timer");
        const iconEl = document.getElementById("ad-overlay-icon");
        const titleEl = document.getElementById("ad-overlay-title");
        const descEl = document.getElementById("ad-overlay-desc");
        const barEl = document.getElementById("ad-overlay-bar");
        const claimBtn = document.getElementById("btn-ad-claim");
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        if (!overlay || !claimBtn) {
            this.isAdPaused = false;
            if (window.sfx && typeof window.sfx.resumeAfterAd === "function") {
                window.sfx.resumeAfterAd();
            }
            if (onComplete) onComplete();
            return;
        }

        this.isAdPaused = true;
        if (window.sfx && typeof window.sfx.pauseForAd === "function") {
            window.sfx.pauseForAd();
        }

        if (badgeEl) badgeEl.textContent = badgeText;
        if (iconEl) iconEl.textContent = iconTxt;
        if (titleEl) titleEl.textContent = titleTxt;
        if (descEl) descEl.textContent = descTxt;
        if (barEl) barEl.style.width = "0%";

        let remaining = seconds;
        claimBtn.disabled = true;
        claimBtn.style.opacity = "0.6";
        claimBtn.textContent = t("adOverlayPlaying", { sec: remaining }) || `⏳ Reklam Oynatılıyor... (${remaining} sn)`;
        if (timerEl) timerEl.textContent = `⏳ ${remaining}s`;
        overlay.classList.remove("hidden");

        if (this.adTimerInterval) clearInterval(this.adTimerInterval);
        const totalTicks = seconds * 4;
        let tick = 0;

        this.adTimerInterval = setInterval(() => {
            tick++;
            const pct = Math.min(100, Math.round((tick / totalTicks) * 100));
            if (barEl) barEl.style.width = `${pct}%`;
            remaining = Math.max(0, Math.ceil((totalTicks - tick) / 4));
            if (timerEl) timerEl.textContent = remaining > 0 ? `⏳ ${remaining}s` : (t("adOverlayReady") || "✓ Hazır!");

            if (tick >= totalTicks) {
                clearInterval(this.adTimerInterval);
                this.adTimerInterval = null;
                claimBtn.disabled = false;
                claimBtn.style.opacity = "1";
                claimBtn.textContent = t("adOverlayClaimBtn") || "🎁 ÖDÜLÜ AL VE OYUNA DÖN ✓";
            } else {
                claimBtn.textContent = t("adOverlayPlaying", { sec: remaining }) || `⏳ Reklam Oynatılıyor... (${remaining} sn)`;
            }
        }, 250);

        claimBtn.onclick = () => {
            if (claimBtn.disabled) return;
            overlay.classList.add("hidden");
            this.isAdPaused = false;
            if (window.sfx && typeof window.sfx.resumeAfterAd === "function") {
                window.sfx.resumeAfterAd();
            }
            window.sfx.buy();
            if (onComplete) onComplete();
        };
    }

    revivePlayerWithAd() {
        const maxRevives = this.isTrollMode ? 1 : 2;
        if ((this.reviveCountInLevel || 0) >= maxRevives || !this.player) return;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const executeReviveGrant = () => {
            this.reviveCountInLevel = (this.reviveCountInLevel || 0) + 1;
            this.reviveUsedInLevel = (this.reviveCountInLevel >= maxRevives);
            this._lastFailReason = null;
            document.getElementById("screen-modal").classList.add("hidden");

            // Find the closest safe solid surface near the player's current X so they don't spawn over lava
            let safeX = this.player.x;
            let safeY = 12 * window.TILE_SIZE - 64;
            const revInSub = Boolean(this.inSubChamber && this.subChamber);
            if (revInSub) {
                safeX = this.subChamber.spawnX;
                safeY = this.subChamber.spawnY;
            } else {
                this.inSubChamber = false;
                if (this.activeCheckpoint) {
                    safeX = this.activeCheckpoint.x;
                    safeY = this.activeCheckpoint.y - 12;
                } else if (this.solids && this.solids.length > 0) {
                    const walkable = this.solids.filter((s) => s.type !== "wall" && !s.isTrollTrapFloor && s.y <= 12.5 * window.TILE_SIZE);
                    let best = walkable[0];
                    let bestDist = Infinity;
                    for (const s of walkable) {
                        const cx = s.x + s.w / 2;
                        const d = Math.abs(this.player.x - cx);
                        if (d < bestDist) {
                            bestDist = d;
                            best = s;
                        }
                    }
                    if (best) {
                        safeX = Math.max(best.x + 24, Math.min(best.x + best.w - 48, this.player.x));
                        safeY = best.y - this.player.h - 6;
                    }
                }
            }

            this.player.x = safeX;
            this.player.y = safeY;
            this.player.prevX = safeX;
            this.player.prevY = safeY;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.hp = 3;
            this.player.hasShield = true;
            this.player.invulnTimer = 360;
            this.pendingTrollDeathTimer = 0;
            this.uraniumBombs = [];
            const revViewW = this.viewW || 1280;
            if (revInSub && this.subChamber) {
                const subMaxCamX = Math.max(this.subChamber.x, this.subChamber.x + this.subChamber.w - revViewW);
                this.camera.x = Math.max(this.subChamber.x, Math.min(subMaxCamX, safeX - revViewW * 0.35));
                this.camera.y = this.getDefaultSubCameraY(this.subChamber);
            } else {
                this.camera.x = Math.max(0, safeX - revViewW * 0.35);
                this.camera.y = this.getDefaultMainCameraY();
            }
            this.camera.prevX = this.camera.x;
            this.camera.prevY = this.camera.y;

            // Clear nearby enemies within 350px so player is 100% safe
            if (this.enemies && this.enemies.length > 0) {
                for (const en of this.enemies) {
                    if (Math.hypot(en.x - safeX, en.y - safeY) < 350) {
                        en.dead = true;
                        this.recordEnemyDefeated(en);
                        this.spawnParticles(en.x + (en.w || 24) / 2, en.y + (en.h || 24) / 2, 12, "#00f2fe", 4);
                    }
                }
            }

            this.state = "playing";
            if (this.levelTimeLimitSec > 0 && this.levelTimeLeftSec < 12) {
                this.levelTimeLeftSec = 12;
            }
            this.spawnParticles(safeX + 16, safeY + 20, 32, "#06d6a0", 5);
            const reviveMsg = window.translateMarinextGameText ? window.translateMarinextGameText("❤️ CANLANDIN! + KALKAN AKTİF 🛡️", this.lang) : "❤️ CANLANDIN! + KALKAN AKTİF 🛡️";
            this.floatingTexts.push(new window.FloatingText(safeX + 16, safeY - 20, reviveMsg, "#06d6a0"));
            if (window.sfx && typeof window.sfx.powerup === "function") {
                window.sfx.powerup();
            }
            this.updateHUD();
        };

        if (this.hasVipPass()) {
            executeReviveGrant();
            const vipMsg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastVipInstantUsed"))
                || "👑 VIP ayrıcalığı kullanıldı! Reklamsız anında ödül hesaba eklendi.";
            this.showQuickToast(vipMsg, "#ffd166");
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("vip_instant_reward_used", { placement: "revive" });
            }
            return;
        }

        this.showRewardedAd(
            t("adReviveTitle") || "❤️ Kaldığın Yerden 3 Can + Kalkanla Canlan",
            t("adReviveDesc") || "Reklam sonunda 3 Tam Can (♥♥♥) ve Aether Kalkanı (🛡) ile kaldığın yerden devam edeceksin!",
            executeReviveGrant,
            { placement: "revive" }
        );
    }

    claimBossPowerUpWithAd() {
        const isBoss = Boolean(this.boss) || Boolean(this.levelInfo && this.levelInfo.isBossLevel);
        if (!isBoss || !this.player) return;
        const targetIdx = this.isAct2Mode
            ? (this.selectedAct2Level || 0)
            : (this.isTrollMode ? (this.selectedTrollLevel || 0) : (this.selectedLevel || 0));
        const targetTroll = Boolean(this.isTrollMode);
        const targetAct2 = !targetTroll && Boolean(this.isAct2Mode);
        const t = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
        const armAndRestart = () => {
            this.pendingBossPowerUp = {
                levelIdx: targetIdx,
                isTroll: targetTroll,
                isAct2: targetAct2
            };
            const modalEl = document.getElementById("screen-modal");
            if (modalEl) modalEl.classList.add("hidden");
            this.showQuickToast(
                t("toastBossPowerupArmed") || "⚔️ Boss Güçlendirmesi hazır! Hemen +1 ♥, Kalkan ve +20% Hasar ile başlıyorsun!",
                "#06d6a0",
                2600
            );
            this.startLevel(targetIdx, targetTroll, targetAct2);
        };
        if (this.hasVipPass()) {
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("vip_instant_reward_used", { placement: "boss_powerup" });
            }
            armAndRestart();
            return;
        }
        if (this.isAndroidTvMode()) return;
        this.showRewardedAd(
            t("btnAdBossPowerup") || "⚔️ BOSS GÜÇLENDİRME",
            t("toastBossPowerupArmed") || "+1 ♥ Can + 🛡 Kalkan + %20 Boss Hasarı",
            armAndRestart,
            { placement: "boss_powerup" }
        );
    }

    doubleVictoryRewardsWithAd() {
        if (this.doubleRewardUsedInLevel) return;
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        const bonusEmeralds = Math.max(5, this.collectedEmeralds || 5);
        const bonusCrystals = Math.max(10, this.collectedCoins || 10);
        const bonusGoldCoins = Math.max(25, (this.collectedGoldCoins || 10) + 15);
        const applyDoubleGrant = () => {
            this.doubleRewardUsedInLevel = true;
            this.addGoldCoins(bonusGoldCoins, true);
            this.addEmeralds(bonusEmeralds, true);
            this.addCrystals(bonusCrystals, true);
            this.score += 1500;
            const dblBtn = document.getElementById("btn-ad-double");
            if (dblBtn) dblBtn.classList.add("hidden");
            document.getElementById("stat-emeralds").textContent = `${this.collectedEmeralds}/${this.totalLevelEmeralds} (${this.walletEmeralds})`;
            document.getElementById("stat-coins").textContent = `${this.collectedCoins} (+${bonusGoldCoins} ✪)`;
            document.getElementById("stat-score").textContent = this.score;
            this.updateMapUI();
            if (this.player) this.updateHUD();
        };

        if (this.hasVipPass()) {
            if (window.sfx && typeof window.sfx.emerald === "function") {
                window.sfx.emerald();
            }
            applyDoubleGrant();
            const vipMsg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastVipInstantUsed"))
                || "👑 VIP ayrıcalığı kullanıldı! Reklamsız anında ödül hesaba eklendi.";
            this.showQuickToast(vipMsg, "#ffd166");
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("vip_instant_reward_used", { placement: "victory_double" });
            }
            return;
        }

        this.showRewardedAd(
            t("adDoubleTitle") || "✪ Bölüm Ödüllerini 2'ye Katla (2x Bonus)",
            t("adDoubleDesc", { coins: bonusGoldCoins, emeralds: bonusEmeralds, crystals: bonusCrystals }) ||
                `Ekstra +${bonusGoldCoins} ✪ Coin, +${bonusEmeralds} ❖ Antik Zümrüt ve +${bonusCrystals} ◆ Kristal kazanacaksın!`,
            applyDoubleGrant,
            { placement: "victory_double" }
        );
    }

    claimChestRewardWithAd() {
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        this.triggerOptionalRewardOrVipSkip(
            "chest",
            t("adChestTitle") || "🎁 Ücretsiz Hazine Sandığı (+60 ✪ Coin & +15 ❖ Zümrüt)",
            t("adChestDesc") || "Tamamlandığında anında +60 ✪ Coin ve +15 ❖ Antik Zümrüt cüzdanına eklenecek!",
            () => {
                this.addGoldCoins(60, true);
                this.addEmeralds(15, true);
                this.renderCharacterItems();
                this.renderCustomizeItems();
                this.updateMapUI();
                if (this.player) this.updateHUD();
            }
        );
    }

    dealTrollThreeHeartsDamage(reasonText, delayDeath = false) {
        if (!this.player) return;
        window.sfx.hurt();
        this.shakeScreen(18);
        this.player.hasShield = false;
        this.player.hp = Math.max(0, this.player.hp - 3);
        this.player.invulnTimer = 55;
        this.spawnParticles(this.player.x + 16, this.player.y + 20, 26, "#ff2a85", 5.5);
        this.floatingTexts.push(new window.FloatingText(this.player.x + 16, this.player.y - 24, reasonText, "#ff2a85"));
        this.updateHUD();
        if (this.player.hp <= 0) {
            if (delayDeath && !this.activeCheckpoint) {
                this._lastFailReason = "troll_trap";
                this.pendingTrollDeathTimer = Math.max(this.pendingTrollDeathTimer, 42);
            } else {
                this.handlePlayerDeath("troll_trap");
            }
        }
    }

    triggerMysteryBlock(block) {
        if (block.hit) {
            window.sfx.blockHit();
            return;
        }
        block.hit = true;
        block.bounce = 10;
        window.sfx.blockHit();
        this.spawnParticles(block.x + 24, block.y, 12, "#ffd166", 3.5);

        if (block.content === "troll_uranium") {
            // ☢️ TROLL TRAP #2: Detailed Uranium Nuclear Warhead Bombs Rain onto player's head (-3 Hearts!)
            window.sfx.hurt();
            this.shakeScreen(16);
            this.floatingTexts.push(new window.FloatingText(block.x + 24, block.y - 24, "☢️ DİKKAT! GÖKTEN URANYUM BOMBASI YAĞIYOR! (-3 ♥)", "#70e000"));
            const baseX = this.player ? this.player.x + 16 : block.x + 24;
            const startTopY = (this.player ? this.player.y : block.y) - 230;
            const offsets = [0, -52, 52, -104, 104, -26, 26];
            for (let i = 0; i < offsets.length; i++) {
                this.uraniumBombs.push({
                    x: baseX + offsets[i],
                    y: startTopY - i * 42,
                    vy: 2.6 + (i % 3) * 0.45,
                    r: 22,
                    wobble: i * 1.1,
                    damagedPlayer: false,
                    exploded: false
                });
            }
            return;
        }

        if (block.content === "coins") {
            this.addCrystals(5);
            this.score += 250;
            window.sfx.coin();
            this.floatingTexts.push(new window.FloatingText(block.x + 24, block.y - 12, "+5 KRİSTAL!", "#00f2fe"));
        } else {
            window.sfx.powerUpSpawn();
            this.powerUps.push(new window.PowerUpItem(block.x + 8, block.y - 36, block.content));
        }
    }

    spawnParticles(x, y, count, color, speed = 3) {
        const isLowPower = this.targetFps === 30;
        const cfgMax = (this.perfConfig && this.perfConfig.maxParticles) ? this.perfConfig.maxParticles : 48;
        const maxTotalParticles = isLowPower ? Math.min(18, cfgMax) : cfgMax;
        const allowed = (isLowPower || (this.perfConfig && this.perfConfig.tier === "lite"))
            ? Math.min(Math.ceil(count * 0.45), 6)
            : Math.min(count, 14);
        for (let i = 0; i < allowed; i++) {
            if (this.particles.length >= maxTotalParticles) {
                this.particles.shift();
            }
            const angle = Math.random() * Math.PI * 2;
            const mag = Math.random() * speed + 0.8;
            this.particles.push(
                new window.Particle(
                    x,
                    y,
                    Math.cos(angle) * mag,
                    Math.sin(angle) * mag - 1,
                    color,
                    Math.random() * 4 + 2,
                    Math.floor(Math.random() * 16 + 14)
                )
            );
        }
    }

    shakeScreen(intensity) {
        this.camera.shake = Math.max(this.camera.shake, intensity);
    }

    updateHUD() {
        this.syncFireButtonUI();
        const dom = this._hudDom || (this._hudDom = {
            cp: document.getElementById("hud-checkpoint"),
            hearts: document.getElementById("hud-hearts"),
            levelName: document.getElementById("hud-level-name"),
            powerText: document.getElementById("hud-power-text"),
            keys: document.getElementById("hud-keys-badge"),
            ts: document.getElementById("hud-timeslow-badge"),
            emeralds: document.getElementById("hud-emeralds"),
            levelEmeralds: document.getElementById("hud-level-emeralds"),
            quota: document.getElementById("hud-portal-quota"),
            timer: document.getElementById("hud-timer-badge"),
            gold: document.getElementById("hud-goldcoins"),
            coins: document.getElementById("hud-coins"),
            score: document.getElementById("hud-score"),
            bossFill: document.getElementById("boss-bar-fill"),
            bossName: document.getElementById("boss-hud-name")
        });

        const cpState = this.activeCheckpoint ? (this.activeCheckpoint.freeReviveUsed ? "spent" : "ready") : "none";
        const cpKey = `${this.lang}_${cpState}`;
        if (dom.cp && this._hudKeyCp !== cpKey) {
            this._hudKeyCp = cpKey;
            if (this.activeCheckpoint) {
                const tCp = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                const spent = Boolean(this.activeCheckpoint.freeReviveUsed);
                dom.cp.classList.remove("hidden");
                dom.cp.classList.toggle("checkpoint-spent", spent);
                dom.cp.textContent = spent
                    ? (tCp("checkpointSpentBadge") || "🚩 Kayıt Noktası (0/1)")
                    : (tCp("checkpointReadyBadge") || "🚩 Kayıt Noktası (1/1 Ücretsiz)");
            } else {
                dom.cp.classList.add("hidden");
                dom.cp.classList.remove("checkpoint-spent");
            }
        }

        const heartsKey = `${this.lang}_${this.player.hp}/${this.player.maxHp}_${this.player.hasShield ? 1 : 0}`;
        if (dom.hearts && this._hudKeyHearts !== heartsKey) {
            this._hudKeyHearts = heartsKey;
            let heartsHTML = "";
            for (let i = 0; i < this.player.maxHp; i++) {
                heartsHTML += i < this.player.hp ? `<span class="heart-full">♥</span>` : `<span class="heart-empty">♥</span>`;
            }
            if (this.player.hasShield) {
                const shieldTip = typeof window.translateMarinextGameText === "function"
                    ? window.translateMarinextGameText("AETHER KALKANI AKTİF!", this.lang)
                    : "Aether Shield";
                heartsHTML += `<span class="heart-shield" title="${shieldTip}">🛡</span>`;
            }
            dom.hearts.innerHTML = heartsHTML;
        }

        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        const activeIdx = this.isAct2Mode ? this.selectedAct2Level : (this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel);
        const powerKey = `${this.player.hasFire ? 1 : 0}${this.player.hasShield ? 1 : 0}${this.player.speedTimer > 0 ? 1 : 0}${this.player.inLowGravity ? 1 : 0}${this.player.inReverseGravity ? 1 : 0}${(this.timeSlowTimer || 0) > 0 ? 1 : 0}`;
        const titleKey = `${this.lang}_${this.isAct2Mode ? 1 : 0}_${this.isTrollMode ? 1 : 0}_${activeIdx}_${powerKey}`;
        let cachedLocInfo = null;
        if (this._hudKeyTitle !== titleKey) {
            this._hudKeyTitle = titleKey;
            cachedLocInfo = this.getLocalizedLevelInfo(activeIdx, this.isTrollMode, this.isAct2Mode);
            if (dom.levelName) dom.levelName.textContent = cachedLocInfo.name;
            if (dom.powerText) {
                const powerList = [];
                if (this.player.hasFire) powerList.push("🔥");
                if (this.player.hasShield) powerList.push("🛡");
                if (this.player.speedTimer > 0) powerList.push("⚡");
                if (this.player.inLowGravity) powerList.push("🌌");
                if (this.player.inReverseGravity) powerList.push("🙃");
                if ((this.timeSlowTimer || 0) > 0) powerList.push("⏱️");
                dom.powerText.textContent = powerList.length > 0 ? `${powerList.join(" ")} ${d.shadowMode}` : d.shadowMode;
            }
        }

        const keysReq = (this.portal && this.portal.requiredKeys) || 0;
        const collectedKeysCount = (this.sealKeys || []).filter((k) => k.collected).length;
        const openedRelicsCount = (this.relicChests || []).filter((r) => r.opened).length;
        const tsSec = Math.ceil((this.timeSlowTimer || 0) / 60);
        const qHud = this.getPortalQuotaStatus();

        const badgesKey = `${keysReq}_${this.collectedSealKeys}_${collectedKeysCount}_${qHud.enabled ? 1 : 0}_${qHud.gotKeys || 0}_${tsSec}`;
        if (this._hudKeyBadges !== badgesKey) {
            this._hudKeyBadges = badgesKey;
            if (dom.keys) {
                if (keysReq > 0) {
                    const gotKeysHud = (qHud && qHud.enabled && qHud.reqKeys > 0) ? qHud.gotKeys : (this.collectedSealKeys || 0);
                    dom.keys.classList.remove("hidden");
                    dom.keys.textContent = `🔑 ${gotKeysHud}/${keysReq}`;
                    dom.keys.style.borderColor = gotKeysHud >= keysReq ? "#06d6a0" : "rgba(255, 209, 102, 0.85)";
                } else {
                    dom.keys.classList.add("hidden");
                }
            }
            if (dom.ts) {
                if (tsSec > 0) {
                    dom.ts.classList.remove("hidden");
                    dom.ts.textContent = `⏱️ ${tsSec}s`;
                } else {
                    dom.ts.classList.add("hidden");
                }
            }
        }

        const walletKey = `${this.lang}_${this.walletEmeralds}_${this.collectedEmeralds}/${this.totalLevelEmeralds}_${this.walletGoldCoins || 0}_${this.walletCoins}_${this.score}`;
        if (this._hudKeyWallet !== walletKey) {
            this._hudKeyWallet = walletKey;
            if (dom.emeralds) dom.emeralds.textContent = this.walletEmeralds;
            if (dom.levelEmeralds) dom.levelEmeralds.textContent = `(${d.levelWord}: ${this.collectedEmeralds}/${this.totalLevelEmeralds})`;
            if (dom.gold) dom.gold.textContent = this.walletGoldCoins || 0;
            if (dom.coins) dom.coins.textContent = this.walletCoins;
            if (dom.score) dom.score.textContent = String(this.score).padStart(5, "0");
        }

        const quotaKey = `${this.lang}_${qHud.enabled ? 1 : 0}_${qHud.unlocked ? 1 : 0}_${this.collectedEmeralds}_${this.collectedCoins}_${this.collectedGoldCoins}_${collectedKeysCount}_${openedRelicsCount}_${this.act2EnemiesDefeated || 0}`;
        if (dom.quota && this._hudKeyQuota !== quotaKey) {
            this._hudKeyQuota = quotaKey;
            if (qHud && qHud.enabled) {
                const summary = this.getPortalMissingSummary();
                dom.quota.textContent = summary.shortHud;
                dom.quota.classList.remove("hidden");
                dom.quota.classList.toggle("unlocked", Boolean(qHud.unlocked));
                dom.quota.classList.toggle("locked", !qHud.unlocked);
            } else {
                dom.quota.classList.add("hidden");
            }
        }

        const timerSec = this.levelTimeLimitSec > 0 ? Math.max(0, Math.ceil(this.levelTimeLeftSec || 0)) : -1;
        const timerKey = String(timerSec);
        if (dom.timer && this._hudKeyTimer !== timerKey) {
            this._hudKeyTimer = timerKey;
            if (this.levelTimeLimitSec > 0) {
                dom.timer.textContent = `⏱️ ${this.formatTimeMMSS(timerSec)}`;
                dom.timer.classList.remove("hidden");
                dom.timer.classList.toggle("timer-warn", timerSec <= 20 && timerSec > 10);
                dom.timer.classList.toggle("timer-danger", timerSec <= 10);
            } else {
                dom.timer.classList.add("hidden");
                dom.timer.classList.remove("timer-warn", "timer-danger");
            }
        }

        if (this.boss) {
            const bossKey = `${this.lang}_${this.boss.hp}_${this.boss.maxHp}_${this.boss.statusText}_${this.boss.shieldActive ? 1 : 0}`;
            if (this._hudKeyBoss !== bossKey) {
                this._hudKeyBoss = bossKey;
                const ratio = Math.max(0, Math.min(1, this.boss.hp / Math.max(1, this.boss.maxHp)));
                if (dom.bossFill) {
                    dom.bossFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
                }
                if (dom.bossName) {
                    if (!cachedLocInfo) cachedLocInfo = this.getLocalizedLevelInfo(activeIdx, this.isTrollMode, this.isAct2Mode);
                    const bossTitle = this.lang === "tr" ? this.boss.name : cachedLocInfo.shortName.toUpperCase();
                    const bossStatus = typeof window.translateMarinextGameText === "function"
                        ? window.translateMarinextGameText(this.boss.statusText, this.lang)
                        : (this.lang === "tr" ? this.boss.statusText : (this.boss.shieldActive ? (d.bossShieldText || "🛡") : (d.bossVulnText || "🎯")));
                    dom.bossName.textContent = `${bossTitle} • ${bossStatus}`;
                }
            }
        } else {
            this._hudKeyBoss = "noboss";
        }
    }

    update() {
        if (this.isAdPaused || this._multiWindowAutoPaused || (window.sfx && window.sfx.adPlaying)) return;
        const isLiteOrTv = (this.perfConfig && this.perfConfig.tier === "lite") || this.isAndroidTvMode();
        this._previewTickToggle = !this._previewTickToggle;
        if (!isLiteOrTv || this._previewTickToggle) {
            this.drawCustomizePreview();
            this.drawCharacterPreview();
        }

        if (this.state !== "playing") return;

        const sporeLimit = (this.perfConfig && this.perfConfig.bgSporesCount) || this.bgSpores.length;
        const sporeWrapH = this.viewH || 720;
        for (let i = 0; i < sporeLimit && i < this.bgSpores.length; i++) {
            const sp = this.bgSpores[i];
            sp.y += sp.speedY;
            sp.phase += 0.025;
            if (sp.y < 0) sp.y = sporeWrapH;
        }

        this.levelTick = (this.levelTick || 0) + 1;
        if (this.timeSlowTimer > 0) this.timeSlowTimer--;
        if (this.timeSlowCooldown > 0) this.timeSlowCooldown--;
        const worldTs = (this.timeSlowTimer > 0) ? 0.45 : 1.0;
        this.worldEffectTick = (this.worldEffectTick || 0) + worldTs;
        this.syncAbilityTouchButtonsUI();

        if (this.levelTimeLimitSec > 0) {
            this.levelTimeLeftSec = Math.max(0, (this.levelTimeLeftSec || 0) - (1 / 60) * worldTs);
            const curSec = Math.max(0, Math.ceil(this.levelTimeLeftSec));
            if (curSec !== this._lastTimerWarnSec) {
                this._lastTimerWarnSec = curSec;
                this.updateHUD();
                if (curSec > 0 && curSec <= 5 && window.sfx && !window.sfx.sfxMuted && typeof window.sfx.playRawTone === "function") {
                    window.sfx.playRawTone(880, "sine", 0.045, 0.06, 660);
                }
            }
            if (this.levelTimeLeftSec <= 0) {
                this.triggerTimeExpired();
                return;
            }
        }

        if (this.player) {
            this.player.prevX = this.player.x;
            this.player.prevY = this.player.y;
        }
        this.camera.prevX = this.camera.x;
        this.camera.prevY = this.camera.y || 0;

        for (const mp of this.movingPlatforms) {
            mp.t += 0.015 * mp.speed * worldTs;
            const prevX = mp.x;
            const prevY = mp.y;
            mp.prevX = prevX;
            mp.prevY = prevY;
            const factor = (Math.sin(mp.t) + 1) / 2;
            mp.x = mp.startX + (mp.endX - mp.startX) * factor;
            mp.y = mp.startY + (mp.endY - mp.startY) * factor;
            mp.currentVx = mp.x - prevX;
            mp.currentVy = mp.y - prevY;
        }

        const activeCrumbles = [];
        for (const cp of this.crumblePlatforms) {
            if (cp.state === "idle") {
                activeCrumbles.push(cp);
            } else if (cp.state === "shaking") {
                cp.timer--;
                activeCrumbles.push(cp);
                if (cp.timer <= 0) {
                    cp.state = "gone";
                    cp.timer = 190;
                    this.spawnParticles(cp.x + cp.w / 2, cp.y + 10, 14, "#ffd166", 3.5);
                }
            } else if (cp.state === "gone") {
                cp.timer--;
                if (cp.timer <= 0) {
                    cp.state = "idle";
                }
            }
        }

        for (const mb of this.mysteryBlocks) {
            if (mb.bounce > 0) {
                mb.y = mb.baseY - Math.sin((mb.bounce / 10) * Math.PI) * 10;
                mb.bounce--;
            } else {
                mb.y = mb.baseY;
            }
        }

        const isRidingSubElevator = this.updateSubElevatorRide();
        if (!isRidingSubElevator) {
            if (!this.inSubChamber && this.player) {
                this._maxOverworldX = Math.max(this._maxOverworldX || 120, this.player.x);
            }
            this.player.update(this.input, this.solids, this.movingPlatforms, activeCrumbles, this);
        }

        // 🚀 SUPER TRAMPOLINES (Süper Hidrolik Yaylı Trambolinler — Yüksek İrtifa Fırlatma!)
        if (this.jumpPads && this.player) {
            for (const jp of this.jumpPads) {
                if (jp.anim > 0) jp.anim--;
                if (this.player.intersects(jp) && this.player.vy >= -3.5 && jp.anim <= 5) {
                    const launchVy = Math.min(Number(jp.boostVy) || -25.8, -24.8);
                    this.player.vy = launchVy;
                    this.player.springBoostTimer = 28;
                    this.player.onGround = false;
                    this.player.jumpsLeft = this.player.inUnderwater ? (this.player.maxJumps + 1) : this.player.maxJumps;
                    jp.anim = 22;
                    this.shakeScreen(6);
                    window.sfx.wallJump();
                    this.spawnParticles(jp.x + jp.w / 2, jp.y, 18, "#06d6a0", 5.8);
                    this.spawnParticles(jp.x + jp.w / 2, jp.y - 6, 12, "#ffd166", 4.8);
                    this.floatingTexts.push(new window.FloatingText(jp.x + jp.w / 2, jp.y - 18, "🚀 SÜPER TRAMBOLİN! YÜKSEK FIRLATMA!", "#06d6a0"));
                }
            }
        }

        // 🌀 INDUSTRIAL WIND TURBINE FANS & DIRECTIONAL AIRSTREAMS (Yönlü Rüzgar Fanları)
        if (this.windZones && this.player) {
            for (const wz of this.windZones) {
                if (this.player.intersects(wz)) {
                    const fy = wz.forceY !== undefined ? wz.forceY : -0.68;
                    const fx = wz.forceX !== undefined ? wz.forceX : 0;
                    if (fy < 0) {
                        this.player.vy = Math.max(-10.8, this.player.vy + fy);
                    } else if (fy > 0) {
                        this.player.vy = Math.min(11.5, this.player.vy + fy);
                    }
                    if (fx !== 0) {
                        this.player.vx = Math.max(-8.8, Math.min(8.8, this.player.vx + fx));
                    }
                    this.player.jumpsLeft = Math.max(1, this.player.jumpsLeft);
                    if (this.levelTick % 5 === 0) {
                        this.spawnParticles(
                            this.player.x + this.player.w / 2,
                            this.player.y + this.player.h / 2,
                            1,
                            "#00f2fe",
                            2.4
                        );
                    }
                    if (!wz._lastNoticeTick || (this.levelTick - wz._lastNoticeTick) > 95) {
                        wz._lastNoticeTick = this.levelTick;
                        const dirArrow = Math.abs(fx) >= 0.3 && Math.abs(fy) < 0.25
                            ? (fx > 0 ? "🌀 RÜZGAR FANI SAĞA İTİYOR! >>>" : "<<< 🌀 RÜZGAR FANI SOLA İTİYOR!")
                            : "🌀 RÜZGAR FANI YUKARI İTİYOR! ▲▲";
                        this.floatingTexts.push(
                            new window.FloatingText(
                                this.player.x + this.player.w / 2,
                                this.player.y - 16,
                                dirArrow,
                                "#00f2fe"
                            )
                        );
                    }
                }
            }
        }

        // ⚡ LASER GATES (Zamanlamalı Lazer Kapıları)
        if (this.laserGates && this.player) {
            const effTick = Math.floor(this.worldEffectTick || this.levelTick || 0);
            for (const lg of this.laserGates) {
                const period = lg.period || 110;
                const onDur = lg.onDuration || 55;
                const cycle = (effTick + (lg.phase || 0)) % period;
                lg.active = cycle < onDur;
                lg.warning = !lg.active && cycle > period - 24;
                if (lg.active && this.player.intersects(lg)) {
                    const wasVuln = this.player.invulnTimer <= 0;
                    this.player.vy = -8.5;
                    this.player.takeDamage(this, "laser_gate");
                    if (wasVuln) {
                        this.spawnParticles(lg.x + lg.w / 2, this.player.y + 20, 14, "#ff0055", 4.5);
                        this.floatingTexts.push(new window.FloatingText(lg.x + lg.w / 2, this.player.y - 12, "⚡ LAZER KAPISI!", "#ff0055"));
                    }
                }
            }
        }

        // 😡 TROLL TRAP #1: Specific Collapsing Trap Floors (Yer bir anda çöküp 3 kalp götürür!)
        if (this.isTrollMode && this.player) {
            const pxCenter = this.player.x + this.player.w / 2;
            const pyBottom = this.player.y + this.player.h;
            for (const s of this.solids) {
                if (s.isTrollTrapFloor && !s.trollCollapsed) {
                    if (
                        pxCenter >= s.x + 8 &&
                        pxCenter <= s.x + s.w - 8 &&
                        pyBottom >= s.y - 6 &&
                        pyBottom <= s.y + 24
                    ) {
                        s.trollCollapsed = true;
                        s.y = 99999;
                        window.sfx.crumble();
                        this.spawnParticles(pxCenter, pyBottom, 26, "#ff2a85", 5.5);
                        this.dealTrollThreeHeartsDamage("😡 TROL TUZAĞI! YER BİR ANDA ÇÖKTÜ (-3 ♥)!");
                        break;
                    }
                }
            }

            // 🙃 TROLL TRAP #4: Hidden Surprise Spring Traps (Görünmez Ters Trol Yayları)
            if (this.trollSpringTraps) {
                for (const sp of this.trollSpringTraps) {
                    if (sp.anim > 0) sp.anim--;
                    if (this.player.intersects(sp) && sp.anim <= 8) {
                        sp.revealed = true;
                        sp.anim = 24;
                        this.player.vy = sp.boostVy || -22.5;
                        this.player.vx = sp.boostVx || -4.2;
                        this.player.onGround = false;
                        this.player.jumpsLeft = this.player.maxJumps;
                        window.sfx.jump();
                        this.shakeScreen(10);
                        this.spawnParticles(sp.x + sp.w / 2, sp.y, 20, "#ff2a85", 4.8);
                        this.floatingTexts.push(new window.FloatingText(sp.x + sp.w / 2, sp.y - 16, "🙃 SÜRPRİZ TROL YAYI! HAVAYA UÇTUN!", "#ff2a85"));
                    }
                }
            }

            // 😈 TROLL TRAP #5: Sky-Drop Ambush Enemy Zones (Gökten Düşen Sürpriz Trol Pususu)
            if (this.trollAmbushZones) {
                for (const az of this.trollAmbushZones) {
                    if (!az.triggered && this.player.x >= az.triggerX - 95) {
                        az.triggered = true;
                        const count = az.count || 1;
                        for (let k = 0; k < count; k++) {
                            const dropX = az.spawnX + k * 75;
                            const dropY = az.spawnY - k * 35;
                            const ambushEnemy = new window.Enemy(
                                {
                                    x: dropX,
                                    y: dropY,
                                    minX: az.minX || (dropX - 140),
                                    maxX: az.maxX || (dropX + 140),
                                    type: az.enemyType || "armored",
                                    speedMult: az.speedMult || 1.35
                                },
                                this.selectedTrollLevel + 15
                            );
                            this.enemies.push(ambushEnemy);
                            this.spawnParticles(dropX + 18, dropY + 40, 18, "#ff2a85", 4.5);
                        }
                        window.sfx.powerUpSpawn();
                        this.shakeScreen(8);
                        this.floatingTexts.push(new window.FloatingText(az.spawnX, this.player.y - 28, "😈 GÖKTEN SÜRPRİZ TROL PUSUSU!", "#ff2a85"));
                    }
                }
            }
        }

        // ☢️ TROLL TRAP #2: Raining Uranium Nuclear Warhead Bombs from Specific [?] Box (-3 Hearts!)
        let anyUraniumHitPlayer = false;
        for (let i = this.uraniumBombs.length - 1; i >= 0; i--) {
            const ub = this.uraniumBombs[i];
            ub.wobble = (ub.wobble || 0) + 0.18;
            ub.vy = Math.min(ub.vy + 0.24, 9.2);
            ub.y += ub.vy;

            if (Math.random() < 0.55) {
                this.spawnParticles(ub.x + (Math.random() - 0.5) * 10, ub.y - 34, 1, "#70e000", 2.2);
            }

            let hitSomething = false;
            if (this.player) {
                const px = Math.max(this.player.x, Math.min(ub.x, this.player.x + this.player.w));
                const py = Math.max(this.player.y, Math.min(ub.y + 14, this.player.y + this.player.h));
                if (Math.hypot(ub.x - px, (ub.y + 14) - py) < ub.r + 8) {
                    hitSomething = true;
                    anyUraniumHitPlayer = true;
                }
            }

            if (!hitSomething) {
                for (const s of this.solids) {
                    if (
                        ub.x >= s.x - 10 &&
                        ub.x <= s.x + s.w + 10 &&
                        ub.y + 28 >= s.y &&
                        ub.y - 20 <= s.y + s.h
                    ) {
                        hitSomething = true;
                        if (this.player && Math.hypot((this.player.x + 17) - ub.x, (this.player.y + 24) - ub.y) < 135) {
                            anyUraniumHitPlayer = true;
                        }
                        break;
                    }
                }
            }

            if (hitSomething) {
                this.spawnParticles(ub.x, ub.y + 12, 22, "#70e000", 6.5);
                this.spawnParticles(ub.x, ub.y + 12, 14, "#ffd166", 5.0);
                this.uraniumExplosions.push({
                    x: ub.x,
                    y: ub.y + 16,
                    timer: 0,
                    maxTimer: 44
                });
                this.uraniumBombs.splice(i, 1);
                continue;
            }

            if (ub.y > 760) {
                this.uraniumBombs.splice(i, 1);
            }
        }

        if (anyUraniumHitPlayer && this.player && this.player.hp > 0 && this.pendingTrollDeathTimer === 0) {
            this.dealTrollThreeHeartsDamage("☢️ URANYUM BOMBASI PATLADI! (-3 ♥)", true);
        }

        for (let i = this.uraniumExplosions.length - 1; i >= 0; i--) {
            this.uraniumExplosions[i].timer++;
            if (this.uraniumExplosions[i].timer >= this.uraniumExplosions[i].maxTimer) {
                this.uraniumExplosions.splice(i, 1);
            }
        }

        if (this.pendingTrollDeathTimer > 0) {
            this.pendingTrollDeathTimer--;
            if (this.pendingTrollDeathTimer <= 0) {
                this.handlePlayerDeath("troll_trap");
                return;
            }
        }

        // 🛗 CYBER-ELEVATOR CABIN & UNDERGROUND SUB-PLATFORM CHAMBERS (Sınırsız Çift Yönlü Asansör Kabini)
        if (this.subChamber && this.player && !isRidingSubElevator) {
            const sc = this.subChamber;
            if (sc.cooldown > 0) {
                sc.cooldown--;
            }
            const touchingAnyCabin =
                this.player.intersects(sc.pipeIn) ||
                this.player.intersects(sc.pipeReturn) ||
                this.player.intersects(sc.pipeArrival) ||
                this.player.intersects(sc.pipeOut);

            if (sc.needsExitCabin) {
                if (!touchingAnyCabin && sc.cooldown <= 0) {
                    sc.needsExitCabin = false;
                }
            } else if (sc.cooldown <= 0) {
                if (!this.inSubChamber) {
                    if (this.player.intersects(sc.pipeIn)) {
                        this.enterSubChamber();
                        return;
                    }
                } else {
                    if (this.player.intersects(sc.pipeOut)) {
                        const remainingOrbs = this.coins.filter((c) => c.isSubMissionOrb && !c.collected).length;
                        const remainingEnemies = this.enemies.filter((e) => e.isSubMissionEnemy && !e.dead).length;
                        const needed = Math.max(0, (sc.goal || 4) - (sc.progress || 0));
                        if (!sc.completed && (remainingOrbs + remainingEnemies) < needed) {
                            sc.progress = sc.goal - 1;
                            this.recordSubMissionProgress(sc.pipeOut.x + 28, sc.pipeOut.y);
                        }
                        if (
                            sc.completed ||
                            (remainingOrbs + remainingEnemies === 0) ||
                            (sc.exitHoldTimer > 42)
                        ) {
                            this.exitSubChamber();
                            return;
                        } else {
                            sc.exitHoldTimer = (sc.exitHoldTimer || 0) + 1;
                            if (!sc._lastExitWarnTick || (this.levelTick - sc._lastExitWarnTick) > 75) {
                                sc._lastExitWarnTick = this.levelTick;
                                this.floatingTexts.push(
                                    new window.FloatingText(
                                        sc.pipeOut.x + 28,
                                        sc.pipeOut.y - 16,
                                        "🎯 ÖNCE ALT BÖLÜM GÖREVİNİ TAMAMLA!",
                                        "#ffd166"
                                    )
                                );
                            }
                        }
                    } else {
                        sc.exitHoldTimer = 0;
                    }
                }
            }
        }

        if (!isRidingSubElevator && !this.inSubChamber) {
            const fellBelowPit = this.player.y > 780;
            const fellAboveReverseSky = Boolean(this.player.inReverseGravity && this.player.y < -260);
            if (fellBelowPit || fellAboveReverseSky) {
                this.handlePlayerDeath("fall");
                return;
            }
        } else if (!isRidingSubElevator && this.subChamber && this.player.y > this.subChamber.y + this.subChamber.h + 60) {
            this.player.takeDamage(this, "sub_chamber_fall");
            if (this.state === "playing" && this.player.hp > 0) {
                this.player.x = this.subChamber.spawnX;
                this.player.y = this.subChamber.spawnY;
                this.player.prevX = this.player.x;
                this.player.prevY = this.player.y;
                this.player.vx = 0;
                this.player.vy = 0;
                this.player.invulnTimer = 70;
                const pitViewW = this.viewW || 1280;
                const pitMaxCamX = Math.max(this.subChamber.x, this.subChamber.x + this.subChamber.w - pitViewW);
                this.camera.x = Math.max(this.subChamber.x, Math.min(pitMaxCamX, this.subChamber.spawnX - pitViewW * 0.35));
                this.camera.y = this.getDefaultSubCameraY(this.subChamber);
                this.camera.prevX = this.camera.x;
                this.camera.prevY = this.camera.y;
            }
            return;
        }

        for (const cp of this.checkpoints) {
            if (!cp.activated && this.player.intersects(cp)) {
                cp.activated = true;
                const tCp = (k) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k) : "");
                if (cp.isTrollFakeCheckpoint) {
                    // 🤡 TROLL TRAP #6: Fake Decoy Checkpoint Flag!
                    window.sfx.hurt();
                    this.player.vy = -12.5;
                    this.shakeScreen(10);
                    this.spawnParticles(cp.x + 18, cp.y + 20, 24, "#ff2a85", 4.8);
                    this.floatingTexts.push(new window.FloatingText(cp.x + 18, cp.y - 12, tCp("toastFakeCheckpoint") || "🤡 SAHTE KAYIT BAYRAĞI! GERÇEĞİ İLERİDE!", "#ff2a85"));
                    continue;
                }
                this.activeCheckpoint = { x: cp.x, y: cp.y, freeReviveUsed: false };
                this.checkpointFreeReviveUsed = false;
                const cpQuota = this.getPortalQuotaStatus();
                this.savedCheckpoint = {
                    level: this.isAct2Mode ? this.selectedAct2Level : (this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel),
                    isTroll: Boolean(this.isTrollMode),
                    isAct2: Boolean(this.isAct2Mode),
                    x: cp.x,
                    y: cp.y,
                    freeReviveUsed: false,
                    quotaEm: cpQuota.gotEmeralds || 0,
                    quotaCr: cpQuota.gotCrystals || 0,
                    quotaGc: cpQuota.gotGold || 0,
                    quotaKeys: cpQuota.gotKeys || 0,
                    quotaEnemies: cpQuota.gotEnemies || 0,
                    quotaRelics: cpQuota.gotRelics || 0
                };
                window.sfx.checkpoint();
                this.spawnParticles(cp.x + 18, cp.y + 20, 22, "#06d6a0", 4);
                this.floatingTexts.push(new window.FloatingText(cp.x + 18, cp.y - 10, tCp("toastCheckpointActivated") || "🚩 KAYIT NOKTASI AKTİF! (1/1 ÜCRETSİZ DİRİLME HAZIR)", "#06d6a0"));
                this.updateHUD();
                this.saveProgress(true);
                this.syncLeaderboardToPlayGames();
            }
        }

        const pcx = this.player.x + this.player.w / 2;
        const pcy = this.player.y + this.player.h / 2;
        let touchingAnyPortal = false;
        for (const tp of this.teleporters) {
            const d1 = Math.hypot(pcx - (tp.x1 + 22), pcy - (tp.y1 + 28));
            const d2 = Math.hypot(pcx - (tp.x2 + 22), pcy - (tp.y2 + 28));
            if (d1 < 38 || d2 < 38) {
                touchingAnyPortal = true;
            }
            if (!this.player.inTeleporter && this.player.teleportCooldown <= 0) {
                if (d1 < 34) {
                    this.player.x = tp.x2 + 40;
                    this.player.y = tp.y2;
                    this.player.prevX = this.player.x;
                    this.player.prevY = this.player.y;
                    this.player.vx = 0;
                    this.player.vy = 0;
                    this.player.inTeleporter = true;
                    this.player.teleportCooldown = 45;
                    const tpViewW = this.viewW || 1280;
                    if (this.inSubChamber && this.subChamber) {
                        const tpMaxX = Math.max(this.subChamber.x, this.subChamber.x + this.subChamber.w - tpViewW);
                        this.camera.x = Math.max(this.subChamber.x, Math.min(tpMaxX, this.player.x - tpViewW * 0.35));
                    } else {
                        this.camera.x = Math.max(0, this.player.x - tpViewW * 0.35);
                    }
                    const safeTopSnap1 = this.getSafeTopCameraThreshold();
                    const baseCap1 = (this.inSubChamber && this.subChamber)
                        ? this.getDefaultSubCameraY(this.subChamber)
                        : this.getDefaultMainCameraY();
                    this.camera.y = Math.min(baseCap1, this.player.y - safeTopSnap1);
                    this.camera.prevX = this.camera.x;
                    this.camera.prevY = this.camera.y;
                    window.sfx.teleport();
                    this.spawnParticles(tp.x2 + 22, tp.y2 + 28, 20, tp.color, 4.5);
                    this.floatingTexts.push(new window.FloatingText(tp.x2 + 22, tp.y2 - 10, "🌀 IŞINLANDIN!", tp.color));
                    break;
                } else if (d2 < 34) {
                    this.player.x = tp.x1 + 40;
                    this.player.y = tp.y1;
                    this.player.prevX = this.player.x;
                    this.player.prevY = this.player.y;
                    this.player.vx = 0;
                    this.player.vy = 0;
                    this.player.inTeleporter = true;
                    this.player.teleportCooldown = 45;
                    const tpViewW2 = this.viewW || 1280;
                    if (this.inSubChamber && this.subChamber) {
                        const tpMaxX2 = Math.max(this.subChamber.x, this.subChamber.x + this.subChamber.w - tpViewW2);
                        this.camera.x = Math.max(this.subChamber.x, Math.min(tpMaxX2, this.player.x - tpViewW2 * 0.35));
                    } else {
                        this.camera.x = Math.max(0, this.player.x - tpViewW2 * 0.35);
                    }
                    const safeTopSnap2 = this.getSafeTopCameraThreshold();
                    const baseCap2 = (this.inSubChamber && this.subChamber)
                        ? this.getDefaultSubCameraY(this.subChamber)
                        : this.getDefaultMainCameraY();
                    this.camera.y = Math.min(baseCap2, this.player.y - safeTopSnap2);
                    this.camera.prevX = this.camera.x;
                    this.camera.prevY = this.camera.y;
                    window.sfx.teleport();
                    this.spawnParticles(tp.x1 + 22, tp.y1 + 28, 20, tp.color, 4.5);
                    this.floatingTexts.push(new window.FloatingText(tp.x1 + 22, tp.y1 - 10, "🌀 IŞINLANDIN!", tp.color));
                    break;
                }
            }
        }
        if (!touchingAnyPortal) {
            this.player.inTeleporter = false;
        }

        for (const saw of this.saws) {
            saw.t += 0.0085 * saw.speed;
            saw.angle += 0.09;
            const factor = (Math.sin(saw.t) + 1) / 2;
            saw.x = saw.startX + (saw.endX - saw.startX) * factor;
            saw.y = saw.startY + (saw.endY - saw.startY) * factor;

            const px = Math.max(this.player.x, Math.min(saw.x, this.player.x + this.player.w));
            const py = Math.max(this.player.y, Math.min(saw.y, this.player.y + this.player.h));
            if (Math.hypot(saw.x - px, saw.y - py) < saw.r - 3) {
                this.player.vy = -9;
                this.player.takeDamage(this, "saw");
            }
        }

        for (const st of this.stalactites) {
            if (st.state === "hanging") {
                if (
                    Math.abs((this.player.x + this.player.w / 2) - (st.x + st.w / 2)) < 95 &&
                    this.player.y > st.y &&
                    (this.player.y - st.y) < 520
                ) {
                    st.state = "falling";
                    st.vy = 1.5;
                    window.sfx.crumble();
                }
            } else if (st.state === "falling") {
                const fallAccel = 0.65 + this.selectedLevel * 0.05;
                st.vy = Math.min(st.vy + fallAccel, 15);
                st.y += st.vy;

                if (this.player.intersects(st)) {
                    this.player.takeDamage(this, "stalactite");
                    st.state = "gone";
                    this.spawnParticles(st.x + 14, st.y + 20, 12, "#00f2fe", 4);
                } else if (st.y > (st.isSubChamberStalactite ? 1700 : 740)) {
                    st.state = "gone";
                } else {
                    for (const s of this.solids) {
                        if (s.type !== "wall" && st.x < s.x + s.w && st.x + st.w > s.x && st.y + st.h > s.y && st.y < s.y + s.h) {
                            st.state = "gone";
                            this.spawnParticles(st.x + 14, s.y, 10, "#00f2fe", 3.5);
                            break;
                        }
                    }
                }
            }
        }

        for (const hz of this.hazards) {
            if (this.player.intersects(hz)) {
                const wasVulnerable = this.player.invulnTimer <= 0;
                this.player.vy = -11.5;
                this.player.takeDamage(this, hz.hazardKind || "lava");
                if (wasVulnerable) {
                    const cx = this.player.x + this.player.w / 2;
                    const cy = this.player.y + this.player.h / 2;
                    if (hz.hazardKind === "electric") {
                        this.spawnParticles(cx, cy, 18, "#00f2fe", 5);
                        this.spawnParticles(cx, cy, 10, "#ffd166", 4.5);
                        this.floatingTexts.push(new window.FloatingText(cx, this.player.y - 14, "⚡ YÜKSEK VOLTAJ ELEKTRİK!", "#00f2fe"));
                    } else {
                        this.spawnParticles(cx, cy, 18, "#ff5400", 5);
                        this.spawnParticles(cx, cy, 10, "#ffd166", 4.5);
                        this.floatingTexts.push(new window.FloatingText(cx, this.player.y - 14, "🔥 KIZGIN LAV!", "#ff6d00"));
                    }
                }
            }
        }

        for (let i = this.powerUps.length - 1; i >= 0; i--) {
            const p = this.powerUps[i];
            p.update(this.solids);
            if (this.player.intersects(p)) {
                this.player.applyPowerUp(p.type, this);
                this.score += 300;
                this.powerUps.splice(i, 1);
            }
        }

        // Collect Coins & Ancient Emeralds (❖) + Magnet Attraction
        const magnetRange = (this.player && this.player.magnetRadius) || 175;
        const scoreMult = (this.player && this.player.scoreMult) || 1;
        for (const c of this.coins) {
            if (c.collected) continue;
            c.anim += 0.08;
            const dx = (this.player.x + this.player.w / 2) - c.x;
            const dy = (this.player.y + this.player.h / 2) - c.y;
            const dist = Math.hypot(dx, dy);
            if (this.player.hasMagnet && !c.isTrollTeleport && !c.isFakeEmerald && dist < magnetRange && dist > 5) {
                c.x += (dx / dist) * 6.8;
                c.y += (dy / dist) * 6.8;
            }
            if (dist < 32) {
                if (c.type === "emerald" && c.isTrollTeleport) {
                    // 😡 TROLL TRAP #3: Specific Ancient Emerald Teleports Player Back to Level Start!
                    window.sfx.teleport();
                    window.sfx.hurt();
                    this.shakeScreen(16);
                    this.spawnParticles(c.x, c.y, 24, "#ff2a85", 5.5);
                    this.player.x = 120;
                    this.player.y = 12 * window.TILE_SIZE - 60;
                    this.player.prevX = this.player.x;
                    this.player.prevY = this.player.y;
                    this.player.vx = 0;
                    this.player.vy = 0;
                    const tpDefCamY = this.getDefaultMainCameraY();
                    this.camera.x = 0;
                    this.camera.y = tpDefCamY;
                    this.camera.prevX = 0;
                    this.camera.prevY = tpDefCamY;
                    this.spawnParticles(this.player.x + 16, this.player.y + 20, 26, "#b537f2", 5);
                    this.floatingTexts.push(
                        new window.FloatingText(
                            this.player.x + 16,
                            this.player.y - 18,
                            "😡 SAHTE ZÜMRÜT! EN BAŞA IŞINLANDIN!",
                            "#ff2a85"
                        )
                    );
                    continue;
                }
                c.collected = true;
                if (c.type === "emerald") {
                    this.addEmeralds(1);
                    this.score += Math.round(500 * scoreMult);
                    window.sfx.emerald();
                    this.spawnParticles(c.x, c.y, 18, "#06d6a0", 4.5);
                    this.floatingTexts.push(
                        new window.FloatingText(
                            c.x,
                            c.y - 12,
                            `❖ ANTİK ZÜMRÜT (${this.collectedEmeralds}/${this.totalLevelEmeralds})!`,
                            "#06d6a0"
                        )
                    );
                } else if (c.type === "sub_star") {
                    this.addGoldCoins(3);
                    this.addCrystals(5);
                    this.score += Math.round(300 * scoreMult);
                    window.sfx.emerald();
                    this.spawnParticles(c.x, c.y, 18, "#ffd166", 4.6);
                    this.recordSubMissionProgress(c.x, c.y);
                } else if (c.type === "gold_coin") {
                    const bonusTrig = this.player && this.player.coinBonusChance && Math.random() < this.player.coinBonusChance;
                    const coinGain = bonusTrig ? 3 : 2;
                    this.addGoldCoins(coinGain);
                    this.score += Math.round(120 * scoreMult);
                    window.sfx.coin();
                    this.spawnParticles(c.x, c.y, 12, "#ffd166", 3.6);
                    this.floatingTexts.push(
                        new window.FloatingText(
                            c.x,
                            c.y - 12,
                            `+${coinGain} ✪ COİN!`,
                            "#ffd166"
                        )
                    );
                } else {
                    this.addCrystals(1);
                    this.score += Math.round(50 * scoreMult);
                    window.sfx.coin();
                    this.spawnParticles(c.x, c.y, 8, "#00f2fe", 2.8);
                }
                this.checkPortalQuotaUnlockNotify();
                this.updateHUD();
            }
        }

        if (this.updateAct2Mechanics()) return;

        for (let i = this.fireballs.length - 1; i >= 0; i--) {
            const fb = this.fireballs[i];
            fb.update(this.solids, this);

            if (fb.isEnemy) {
                if (
                    fb.x + fb.r > this.player.x &&
                    fb.x - fb.r < this.player.x + this.player.w &&
                    fb.y + fb.r > this.player.y &&
                    fb.y - fb.r < this.player.y + this.player.h
                ) {
                    fb.dead = true;
                    this.player.takeDamage(this, "enemy_fireball");
                }
            } else {
                for (const en of this.enemies) {
                    if (
                        !en.dead &&
                        fb.x + fb.r > en.x &&
                        fb.x - fb.r < en.x + en.w &&
                        fb.y + fb.r > en.y &&
                        fb.y - fb.r < en.y + en.h
                    ) {
                        fb.dead = true;
                        this.damageEnemy(en, 1, fb.x, true);
                        break;
                    }
                }

                if (
                    this.boss &&
                    !this.boss.dead &&
                    fb.x + fb.r > this.boss.x &&
                    fb.x - fb.r < this.boss.x + this.boss.w &&
                    fb.y + fb.r > this.boss.y &&
                    fb.y - fb.r < this.boss.y + this.boss.h
                ) {
                    fb.dead = true;
                    const fbDmg = typeof this.boss.resolveHitDamage === "function" ? this.boss.resolveHitDamage("fireball") : 1;
                    const dealt = this.boss.takeDamage(fbDmg, this, false);
                    if (!dealt && !this.boss.shieldActive && this.boss.invuln > 0) {
                        this.spawnParticles(fb.x, fb.y, 4, "#ffd166", 2.4);
                    }
                }
            }

            if (fb.dead) this.fireballs.splice(i, 1);
        }

        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const en = this.enemies[i];
            if (en.dead) {
                this.enemies.splice(i, 1);
                continue;
            }
            en.update(this.solids, this);

            if (this.player.intersects(en)) {
                const playerBottom = this.player.y + this.player.h;
                const tvRemoteAssist = Boolean(
                    window.MarinextTV && typeof window.MarinextTV.isRemoteAssistActive === "function" && window.MarinextTV.isRemoteAssistActive()
                );
                const enemyTop = en.y + (tvRemoteAssist ? 26 : 20);

                if (this.player.dashTimer > 0) {
                    this.damageEnemy(en, 1, this.player.x + this.player.w / 2, false);
                } else if (this.player.vy > 0 && playerBottom - this.player.vy <= enemyTop) {
                    this.player.vy = -14.8;
                    this.player.jumpsLeft = this.player.inUnderwater ? (this.player.maxJumps + 1) : this.player.maxJumps;
                    this.damageEnemy(en, 1, this.player.x + this.player.w / 2, false);
                    this.spawnParticles(en.x + en.w / 2, en.y, 10, "#b537f2", 4);
                } else {
                    this.player.takeDamage(this, en.type ? ("enemy_" + en.type) : "enemy");
                }
            }
        }

        if (this.boss && !this.boss.dead) {
            this.boss.update(this.solids, this.player, this);

            for (const sw of this.boss.shockwaves) {
                if (this.player.intersects(sw)) {
                    this.player.takeDamage(this, "boss_shockwave");
                }
            }

            if (this.player.intersects(this.boss)) {
                const playerBottom = this.player.y + this.player.h;
                const isComingFromAbove = this.player.vy > 0 && playerBottom - this.player.vy <= this.boss.y + 44;

                if (!this.boss.shieldActive) {
                    if (isComingFromAbove) {
                        this.player.vy = -15.8;
                        const awayDir = (this.player.x + this.player.w / 2) < (this.boss.x + this.boss.w / 2) ? -1 : 1;
                        if (!this.input.left && !this.input.right) {
                            this.player.vx = awayDir * 4.5;
                        }
                        this.player.jumpsLeft = this.player.inUnderwater ? (this.player.maxJumps + 1) : this.player.maxJumps;
                        this.player.invulnTimer = Math.max(this.player.invulnTimer, 35);
                        const stompDmg = typeof this.boss.resolveHitDamage === "function" ? this.boss.resolveHitDamage("stomp") : 3;
                        const dealt = this.boss.takeDamage(stompDmg, this, true);
                        if (dealt) {
                            this.floatingTexts.push(new window.FloatingText(this.boss.x + 44, this.boss.y - 10, `💥 SÜPER EZMELİ VURUŞ! (-${dealt} CAN)`, "#06d6a0"));
                        }
                    } else {
                        const awayDir = (this.player.x + this.player.w / 2) < (this.boss.x + this.boss.w / 2) ? -1 : 1;
                        this.player.vx = awayDir * 5.0;
                        this.player.vy = -7.5;
                    }
                } else {
                    const awayDir = (this.player.x + this.player.w / 2) < (this.boss.x + this.boss.w / 2) ? -1 : 1;
                    this.player.vx = awayDir * 6.5;
                    this.player.vy = -10.5;
                    this.player.takeDamage(this, "boss_contact");
                }
            }
        }

        const portalUnlocked = !this.portal.lockedUntilBossDead || (this.boss && this.boss.dead);
        if (portalUnlocked) {
            const quotaState = this.getPortalQuotaStatus();
            // 🤡 TROLL TRAP #7: Dodging/Running Exit Portal!
            if (quotaState.unlocked && this.isTrollMode && this.portal.trollDodgesRemaining > 0) {
                const distToPortal = Math.hypot(
                    (this.player.x + this.player.w / 2) - (this.portal.x + 28),
                    (this.player.y + this.player.h / 2) - (this.portal.y + 43)
                );
                if (distToPortal < 120) {
                    this.portal.trollDodgesRemaining--;
                    this.spawnParticles(this.portal.x + 28, this.portal.y + 43, 24, "#ff2a85", 5.2);
                    this.portal.x += 165;
                    window.sfx.teleport();
                    this.shakeScreen(8);
                    this.floatingTexts.push(new window.FloatingText(this.portal.x, this.portal.y - 14, "🤡 HAHAHA! TROL PORTAL KAÇTI! YAKALA!", "#ff2a85"));
                }
            }
            const portalRect = { x: this.portal.x, y: this.portal.y, w: 56, h: 86 };
            if (this.player.intersects(portalRect)) {
                if (!quotaState.unlocked) {
                    this.portalLockedBounceTick = this.levelTick;
                    if (this.player.vx > 0) {
                        this.player.vx = -2.2;
                    }
                    if (!this._lastPortalLockSfxTick || (this.levelTick - this._lastPortalLockSfxTick) > 55) {
                        this._lastPortalLockSfxTick = this.levelTick;
                        window.sfx.blockHit();
                        this.spawnParticles(this.portal.x + 28, this.portal.y + 43, 14, "#ffd166", 3.6);
                    }
                    if (!this.portalQuotaBlockedLogged && window.MarinextAnalytics) {
                        this.portalQuotaBlockedLogged = true;
                        const analyticsLevel = this.isAct2Mode
                            ? (101 + (Number(this.selectedAct2Level) || 0))
                            : (((Number(this.isTrollMode ? this.selectedTrollLevel : this.selectedLevel)) || 0) + 1);
                        window.MarinextAnalytics.logEvent("portal_quota_blocked", {
                            level: analyticsLevel,
                            is_troll: Boolean(this.isTrollMode),
                            is_act2: Boolean(this.isAct2Mode),
                            in_sub_chamber: "0",
                            missing_em: quotaState.missingEmeralds,
                            missing_cr: quotaState.missingCrystals,
                            missing_gc: quotaState.missingGold,
                            missing_keys: quotaState.missingKeys || 0,
                            missing_enemies: quotaState.missingEnemies || 0,
                            missing_relics: quotaState.missingRelics || 0
                        });
                    }
                } else if ((this.portal.requiredKeys || 0) > 0 && (quotaState.enabled ? quotaState.gotKeys : (this.collectedSealKeys || 0)) < this.portal.requiredKeys) {
                    const gotKeysFallback = quotaState.enabled ? quotaState.gotKeys : (this.collectedSealKeys || 0);
                    if (this.player.vx > 0) this.player.vx = -2.2;
                    if (!this._lastPortalLockSfxTick || (this.levelTick - this._lastPortalLockSfxTick) > 55) {
                        this._lastPortalLockSfxTick = this.levelTick;
                        window.sfx.blockHit();
                        this.spawnParticles(this.portal.x + 28, this.portal.y + 43, 14, "#ffd166", 3.6);
                        const missingSealMsg = window.translateMarinextGameText ? window.translateMarinextGameText(`🔑 MÜHÜR EKSİK! (${gotKeysFallback}/${this.portal.requiredKeys})`, this.lang) : `🔑 MÜHÜR EKSİK! (${gotKeysFallback}/${this.portal.requiredKeys})`;
                        this.floatingTexts.push(new window.FloatingText(this.portal.x, this.portal.y - 14, missingSealMsg, "#ffd166"));
                    }
                } else {
                    this.triggerVictory();
                    return;
                }
            }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            this.particles[i].update();
            if (this.particles[i].life <= 0) this.particles.splice(i, 1);
        }
        const maxFt = isLiteOrTv ? 12 : 24;
        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            this.floatingTexts[i].update();
            if (this.floatingTexts[i].life <= 0) {
                if (typeof this.floatingTexts[i].dispose === "function") this.floatingTexts[i].dispose();
                this.floatingTexts.splice(i, 1);
            }
        }
        while (this.floatingTexts.length > maxFt) {
            const oldFt = this.floatingTexts.shift();
            if (oldFt && typeof oldFt.dispose === "function") oldFt.dispose();
        }

        const safeTopThreshold = this.getSafeTopCameraThreshold();
        const hardTopGuard = Math.max(180, safeTopThreshold - 72);

        const camViewW = this.viewW || 1280;
        const camViewH = this.viewH || 720;

        const isActivelyRidingElevator = Boolean(
            isRidingSubElevator &&
            this.subChamber &&
            (this.subChamber.rideState === "descending" || this.subChamber.rideState === "ascending")
        );
        if (isActivelyRidingElevator) {
            const sc = this.subChamber;
            const p = Number(sc.rideProgress) || 0;
            const isDown = sc.rideState === "descending";
            let rideEaseT = 0;
            if (p >= 0.88) {
                rideEaseT = 1;
            } else if (p >= 0.12) {
                const travelT = (p - 0.12) / 0.76;
                rideEaseT = 0.5 - 0.5 * Math.cos(travelT * Math.PI);
            }
            const startCamX = sc.rideStartCamX !== undefined ? sc.rideStartCamX : (this.camera.x || 0);
            const startCamY = sc.rideStartCamY !== undefined ? sc.rideStartCamY : (this.camera.y || 0);
            const destCamX = isDown
                ? Math.max(sc.x, Math.min(Math.max(sc.x, sc.x + sc.w - camViewW), sc.spawnX - camViewW * 0.35))
                : Math.max(0, sc.exitToMainX - camViewW * 0.35);
            const destCamY = isDown
                ? this.getDefaultSubCameraY(sc)
                : this.getDefaultMainCameraY();
            this.camera.x = startCamX + (destCamX - startCamX) * rideEaseT;
            this.camera.y = startCamY + (destCamY - startCamY) * rideEaseT;
        } else if (isRidingSubElevator) {
            // Arrival frame (p >= 1): updateSubElevatorRide() already parked camera.x/y/prevX/prevY cleanly at destination.
        } else if (this.inSubChamber && this.subChamber) {
            const minCamX = this.subChamber.x;
            const maxCamX = Math.max(minCamX, this.subChamber.x + this.subChamber.w - camViewW);
            const targetCamX = Math.max(minCamX, Math.min(maxCamX, this.player.x - camViewW * 0.35));
            this.camera.x += (targetCamX - this.camera.x) * 0.14;
            const baseSubCamY = this.getDefaultSubCameraY(this.subChamber);
            const targetCamY = Math.min(baseSubCamY, this.player.y - safeTopThreshold);
            const curCamY = (this.camera.y !== undefined ? this.camera.y : baseSubCamY);
            const lerpY = targetCamY < curCamY ? 0.22 : 0.14;
            this.camera.y = curCamY + (targetCamY - curCamY) * lerpY;
            const maxAllowedCamY = this.player.y - hardTopGuard;
            if (this.camera.y > maxAllowedCamY) {
                this.camera.y = maxAllowedCamY;
            }
            if (Math.abs(this.camera.y - baseSubCamY) < 0.25 && targetCamY === baseSubCamY) {
                this.camera.y = baseSubCamY;
            }
        } else {
            const targetCamX = Math.max(0, this.player.x - camViewW * 0.35);
            this.camera.x += (targetCamX - this.camera.x) * 0.1;

            // Vertical camera tracking across all stages/heights (keeps character comfortably below top HUD)
            const defaultMainCamY = this.getDefaultMainCameraY();
            const targetCamY = Math.min(defaultMainCamY, this.player.y - safeTopThreshold);
            const curCamY = this.camera.y !== undefined ? this.camera.y : defaultMainCamY;
            const lerpY = targetCamY < curCamY ? 0.22 : 0.14;
            this.camera.y = curCamY + (targetCamY - curCamY) * lerpY;
            const maxAllowedCamY = this.player.y - hardTopGuard;
            if (this.camera.y > maxAllowedCamY) {
                this.camera.y = maxAllowedCamY;
            }
            if (Math.abs(this.camera.y - defaultMainCamY) < 0.25 && targetCamY === defaultMainCamY) {
                this.camera.y = defaultMainCamY;
            }
        }

        if (this.camera.shake > 0) {
            this.camera.shake *= 0.85;
            if (this.camera.shake < 0.4) this.camera.shake = 0;
        }

        this.updateHUD();
    }

    drawBackground(ctx) {
        const w = this.viewW || 1280;
        const h = this.viewH || 720;
        const camYOffset = -(this.camera.y || 0) * 0.22;

        const worldIdx = Math.min(9, Math.max(0, Math.floor((this.selectedLevel || 0) / 10)));
        const worldPalettes = [
            ["#05060f", "#0c1026", "#160d29", "rgba(0, 242, 254, 0.35)"],   // Bölge 1: Kristal
            ["#06141f", "#0a2239", "#132e42", "rgba(144, 224, 239, 0.38)"], // Bölge 2: Buzul
            ["#0d061a", "#1b0b2e", "#2d124d", "rgba(181, 55, 242, 0.36)"],  // Bölge 3: Gölge
            ["#1a0808", "#2d0c0e", "#451411", "rgba(255, 109, 0, 0.38)"],   // Bölge 4: Magma
            ["#041418", "#072a30", "#0b3d42", "rgba(6, 214, 160, 0.36)"],   // Bölge 5: Siber
            ["#140f04", "#281e08", "#3d2c0d", "rgba(255, 209, 102, 0.36)"], // Bölge 6: Çöl
            ["#06071b", "#101238", "#1d1852", "rgba(114, 9, 183, 0.38)"],   // Bölge 7: Kozmik
            ["#05190d", "#0b2e18", "#124224", "rgba(112, 224, 0, 0.35)"],   // Bölge 8: Biyo-Zehir
            ["#081326", "#11284c", "#1d3d70", "rgba(76, 201, 240, 0.38)"],  // Bölge 9: Gökyüzü
            ["#160419", "#2b0830", "#480ca8", "rgba(247, 37, 133, 0.40)"]   // Bölge 10: İmparatorluk
        ];
        const act2Palettes = [
            ["#031824", "#062c3f", "#09425a", "rgba(0, 242, 254, 0.40)"],   // Dünya 11: Atlantis
            ["#071b0e", "#102f1b", "#1c1238", "rgba(56, 176, 0, 0.38)"],   // Dünya 12: Biyo-Orman
            ["#1a1204", "#2e2008", "#47300d", "rgba(255, 209, 102, 0.38)"], // Dünya 13: Saat Kulesi
            ["#081809", "#123015", "#1c4518", "rgba(128, 237, 153, 0.38)"], // Dünya 14: Asit Rafinerisi
            ["#100720", "#221042", "#311859", "rgba(224, 170, 255, 0.40)"]  // Dünya 15: Ayna Katedrali
        ];
        const act2WorldIdx = Math.min(4, Math.max(0, Math.floor((this.selectedAct2Level || 0) / 10)));
        const pal = this.isTrollMode
            ? ["#1c0414", "#2d0722", "#470a32", "rgba(255, 42, 133, 0.42)"]
            : (this.isAct2Mode ? (act2Palettes[act2WorldIdx] || act2Palettes[0]) : (worldPalettes[worldIdx] || worldPalettes[0]));

        // Cached 1D sky gradient + batched GPU vector parallax layers (zero megapixel offscreen blits!)
        const skyKey = `${pal[0]}_${pal[1]}_${pal[2]}_${h}`;
        if (!this._bgSkyGrad || this._bgSkyGradKey !== skyKey) {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, pal[0]);
            grad.addColorStop(0.6, pal[1]);
            grad.addColorStop(1, pal[2]);
            this._bgSkyGrad = grad;
            this._bgSkyGradKey = skyKey;
        }
        ctx.fillStyle = this._bgSkyGrad;
        ctx.fillRect(0, 0, w, h);

        const offset1 = -(((this.camera.x * 0.18) % 260) + 260) % 260;
        ctx.fillStyle = "rgba(18, 23, 52, 0.55)";
        ctx.beginPath();
        for (let x = offset1; x < w + 260; x += 260) {
            const px = Math.floor(x);
            ctx.fillRect(px + 40, 0, 48, h);
            ctx.moveTo(px + 120, camYOffset);
            ctx.lineTo(px + 160, 190 + camYOffset);
            ctx.lineTo(px + 200, camYOffset);
            ctx.closePath();
        }
        ctx.fill();

        const fastTiles = Boolean(this.perfConfig && this.perfConfig.fastTiles);
        ctx.strokeStyle = "rgba(0, 242, 254, 0.08)";
        ctx.lineWidth = 3;
        const offset2 = -(((this.camera.x * 0.38) % 340) + 340) % 340;
        const archY = Math.floor(120 + camYOffset * 0.8);
        const archH = Math.max(80, h - 120);
        for (let x = offset2; x < w + 340; x += 340) {
            ctx.strokeRect(Math.floor(x + 60), archY, 140, archH);
        }

        ctx.fillStyle = pal[3];
        const sporeLimit = (this.perfConfig && this.perfConfig.bgSporesCount) || this.bgSpores.length;
        if (fastTiles) {
            for (let i = 0; i < sporeLimit && i < this.bgSpores.length; i++) {
                const sp = this.bgSpores[i];
                const sx = ((sp.x - this.camera.x * 0.45) % w + w) % w;
                const sy = ((sp.y + camYOffset * 1.4) % h + h) % h;
                const d = sp.r * 2;
                ctx.fillRect(Math.floor(sx + Math.sin(sp.phase) * 8 - sp.r), Math.floor(sy - sp.r), d, d);
            }
        } else {
            ctx.beginPath();
            for (let i = 0; i < sporeLimit && i < this.bgSpores.length; i++) {
                const sp = this.bgSpores[i];
                const sx = ((sp.x - this.camera.x * 0.45) % w + w) % w;
                const sy = ((sp.y + camYOffset * 1.4) % h + h) % h;
                const px = sx + Math.sin(sp.phase) * 8;
                ctx.moveTo(px + sp.r, sy);
                ctx.arc(px, sy, sp.r, 0, Math.PI * 2);
            }
            ctx.fill();
        }
    }

    drawUraniumBomb(ctx, ub) {
        ctx.save();
        ctx.translate(ub.x, ub.y);
        const tilt = Math.sin(ub.wobble || 0) * 0.06;
        ctx.rotate(tilt);

        // 0. Vertical Laser Warning Trajectory Line Below Nose Cone
        ctx.save();
        ctx.strokeStyle = "rgba(112, 224, 0, 0.28)";
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 32);
        ctx.lineTo(0, 175);
        ctx.stroke();
        ctx.restore();

        // 1. Top Rocket Thruster Flame / Radioactive Plume
        const flameLen = 18 + Math.sin((ub.wobble || 0) * 4) * 6;
        const flameGrad = ctx.createLinearGradient(0, -34, 0, -34 - flameLen);
        flameGrad.addColorStop(0, "#ffffff");
        flameGrad.addColorStop(0.35, "#aacc00");
        flameGrad.addColorStop(0.75, "#38b000");
        flameGrad.addColorStop(1, "rgba(56, 176, 0, 0)");
        ctx.fillStyle = flameGrad;
        ctx.beginPath();
        ctx.moveTo(-8, -32);
        ctx.quadraticCurveTo(0, -36 - flameLen, 8, -32);
        ctx.closePath();
        ctx.fill();

        // 2. Stabilizer Tail Fins (Fat-Man Nuclear Tail Assembly)
        ctx.fillStyle = "#1b222c";
        ctx.strokeStyle = "#ffd166";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-19, -33);
        ctx.lineTo(19, -33);
        ctx.lineTo(13, -17);
        ctx.lineTo(-13, -17);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Center Tail Fin Strut
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(-2, -33, 4, 15);

        // 3. Bulbous Armored Nuclear Warhead Casing (Fat-Man + Torpedo Body)
        const bodyGrad = ctx.createLinearGradient(-18, 0, 18, 0);
        bodyGrad.addColorStop(0, "#141a22");
        bodyGrad.addColorStop(0.35, "#334155");
        bodyGrad.addColorStop(0.7, "#1e293b");
        bodyGrad.addColorStop(1, "#0f141c");
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = "#70e000";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(-16, -18, 32, 34, 12);
        ctx.fill();
        ctx.stroke();

        // 4. Yellow & Black Nuclear Hazard Stripes Band
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(-15, -15, 30, 6);
        ctx.fillStyle = "#11151c";
        for (let sx = -12; sx <= 10; sx += 8) {
            ctx.fillRect(sx, -15, 4, 6);
        }

        // 5. Glowing Radioactive Uranium-235 Rod Window + Radiation Disc (☢)
        ctx.save();
        ctx.shadowColor = "#70e000";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#ffd166";
        ctx.strokeStyle = "#11151c";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 1, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#000000";
        ctx.font = "bold 14px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("☢", 0, 1.5);
        ctx.restore();

        // 6. "U-235" Stencil Badge
        ctx.fillStyle = "#aacc00";
        ctx.font = "bold 7.5px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("U-235", 0, 14.5);

        // 7. Conical Warhead Nose Cone (Pointing Downward) & Blinking Detonator Fuse Pin
        ctx.fillStyle = "#222b38";
        ctx.strokeStyle = "#ffd166";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-13, 15);
        ctx.lineTo(13, 15);
        ctx.lineTo(5, 27);
        ctx.lineTo(-5, 27);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Fuse Pin + Flashing Warhead Tip
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 27);
        ctx.lineTo(0, 33);
        ctx.stroke();

        const blinkRed = Math.floor((ub.wobble || 0) * 3) % 2 === 0;
        ctx.fillStyle = blinkRed ? "#ff2a85" : "#70e000";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 34, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawUraniumExplosion(ctx, ex) {
        const p = Math.min(1, ex.timer / ex.maxTimer);
        const alpha = Math.max(0, 1 - p * 0.85);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(ex.x, ex.y);

        // Ground Shockwave Ring
        ctx.strokeStyle = "#aacc00";
        ctx.lineWidth = 4 * (1 - p);
        ctx.beginPath();
        ctx.ellipse(0, 0, 18 + p * 75, 6 + p * 18, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Mushroom Stem
        const stemH = 22 + p * 54;
        const stemGrad = ctx.createLinearGradient(0, 0, 0, -stemH);
        stemGrad.addColorStop(0, "#38b000");
        stemGrad.addColorStop(0.5, "#aacc00");
        stemGrad.addColorStop(1, "#ffd166");
        ctx.fillStyle = stemGrad;
        ctx.beginPath();
        ctx.roundRect(-10 - p * 6, -stemH, 20 + p * 12, stemH, 8);
        ctx.fill();

        // Mushroom Cloud Cap
        ctx.shadowColor = "#70e000";
        ctx.shadowBlur = 18;
        ctx.fillStyle = "#70e000";
        ctx.beginPath();
        ctx.ellipse(0, -stemH, 26 + p * 34, 16 + p * 20, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffd166";
        ctx.beginPath();
        ctx.ellipse(0, -stemH - 2, 16 + p * 20, 9 + p * 11, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#11151c";
        ctx.font = "bold 13px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("☢️ U-235", 0, -stemH + 2);

        ctx.restore();
    }

    drawHazardZone(ctx, hz, viewMinX = -99999, viewMaxX = 99999) {
        const visL = Math.max(hz.x, viewMinX - 28);
        const visR = Math.min(hz.x + hz.w, viewMaxX + 28);
        const visW = visR - visL;
        if (visW <= 0) return;

        const t = performance.now() * 0.004 + (hz.animSeed || 0);
        const fastGrad = Boolean(this.perfConfig && this.perfConfig.fastGradients);
        ctx.save();

        if (hz.hazardKind === "electric") {
            // =========================================================================
            // ⚡ HIGH-VOLTAGE ELECTRIC SHOCK PIT (Viewport-Clipped)
            // =========================================================================
            if (fastGrad) {
                ctx.fillStyle = "rgba(58, 12, 163, 0.55)";
                ctx.fillRect(visL, hz.y - 16, visW, hz.h + 16);
                ctx.fillStyle = "#091e3a";
                ctx.fillRect(visL, hz.y + 4, visW, hz.h - 4);
            } else {
                const glowGrad = ctx.createLinearGradient(0, hz.y - 26, 0, hz.y + hz.h);
                glowGrad.addColorStop(0, "rgba(0, 242, 254, 0)");
                glowGrad.addColorStop(0.28, "rgba(0, 242, 254, 0.22)");
                glowGrad.addColorStop(0.55, "rgba(58, 12, 163, 0.78)");
                glowGrad.addColorStop(1, "#050716");
                ctx.fillStyle = glowGrad;
                ctx.fillRect(visL, hz.y - 24, visW, hz.h + 24);

                const baseGrad = ctx.createLinearGradient(0, hz.y, 0, hz.y + hz.h);
                baseGrad.addColorStop(0, "#091e3a");
                baseGrad.addColorStop(0.45, "#10002b");
                baseGrad.addColorStop(1, "#03040c");
                ctx.fillStyle = baseGrad;
                ctx.fillRect(visL, hz.y + 4, visW, hz.h - 4);
            }

            // Batched Horizontal Energy Grid Bars
            ctx.strokeStyle = "rgba(0, 242, 254, 0.28)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let gy = hz.y + 14; gy < hz.y + hz.h - 4; gy += 16) {
                ctx.moveTo(visL + 4, gy);
                ctx.lineTo(visR - 4, gy);
            }
            ctx.stroke();

            // Left & Right Metallic Tesla Coil Electrodes (only if visible)
            const drawElectrode = (ex, isLeft) => {
                ctx.fillStyle = "#1e293b";
                ctx.strokeStyle = "#ffd166";
                ctx.lineWidth = 1.8;
                const ew = 10;
                const rx = isLeft ? ex : ex - ew;
                ctx.fillRect(rx, hz.y - 6, ew, Math.min(hz.h, 38));
                ctx.strokeRect(rx, hz.y - 6, ew, Math.min(hz.h, 38));

                const orbX = isLeft ? ex + ew + 2 : ex - ew - 2;
                const orbY = hz.y + 4;
                ctx.fillStyle = "#00f2fe";
                ctx.beginPath();
                ctx.arc(orbX, orbY, 5 + Math.sin(t * 5) * 1.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#ffffff";
                ctx.beginPath();
                ctx.arc(orbX, orbY, 2.5, 0, Math.PI * 2);
                ctx.fill();
            };
            if (hz.x >= visL - 18 && hz.x <= visR + 18) drawElectrode(hz.x, true);
            if (hz.x + hz.w >= visL - 18 && hz.x + hz.w <= visR + 18) drawElectrode(hz.x + hz.w, false);

            // Multi-layered Jagged Lightning Bolts Snapping Across Visible Span
            const segments = Math.max(4, Math.floor(visW / (fastGrad ? 34 : 22)));
            const stepX = visW / segments;
            const arcMax = fastGrad ? 2 : 3;

            for (let arcIdx = 0; arcIdx < arcMax; arcIdx++) {
                const baseY = hz.y + 2 + arcIdx * 9;
                const phase = t * (4.2 + arcIdx * 1.3) + arcIdx * 2.1;

                ctx.strokeStyle = arcIdx === 1 ? "#ffd166" : "#00f2fe";
                ctx.lineWidth = arcIdx === 0 ? 3.2 : 2.2;
                ctx.beginPath();
                ctx.moveTo(visL + 4, baseY);
                const pts = [];
                for (let s = 1; s < segments; s++) {
                    const px = visL + s * stepX;
                    const jitter = Math.sin(phase + s * 2.9) * 8 + Math.cos(phase * 1.7 - s * 4.1) * 5;
                    const py = baseY + jitter;
                    pts.push(px, py);
                    ctx.lineTo(px, py);
                }
                ctx.lineTo(visR - 4, baseY);
                ctx.stroke();

                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(visL + 4, baseY);
                for (let p = 0; p < pts.length; p += 2) {
                    ctx.lineTo(pts[p], pts[p + 1]);
                }
                ctx.lineTo(visR - 4, baseY);
                ctx.stroke();
            }

            // Batched Vertical Electric Sparks
            const sparkCount = Math.min(fastGrad ? 4 : 8, Math.max(2, Math.floor(visW / 56)));
            ctx.strokeStyle = "#00f2fe";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let i = 0; i < sparkCount; i++) {
                const sx = visL + 16 + ((i * 53 + Math.floor(t * 28)) % Math.max(24, visW - 32));
                const sy = hz.y - 2 - ((t * 22 + i * 9) % 18);
                ctx.moveTo(sx, hz.y + 8);
                ctx.lineTo(sx - 4, sy + 6);
                ctx.lineTo(sx + 4, sy + 2);
                ctx.lineTo(sx, sy - 4);
            }
            ctx.stroke();
        } else {
            // =========================================================================
            // 🔥 FIERY MOLTEN LAVA (Viewport-Clipped & Batched Draw Calls)
            // =========================================================================
            if (fastGrad) {
                ctx.fillStyle = "rgba(255, 109, 0, 0.26)";
                ctx.fillRect(visL, hz.y - 20, visW, 30);
            } else {
                const heatGrad = ctx.createLinearGradient(0, hz.y - 28, 0, hz.y + 12);
                heatGrad.addColorStop(0, "rgba(255, 84, 0, 0)");
                heatGrad.addColorStop(0.6, "rgba(255, 109, 0, 0.24)");
                heatGrad.addColorStop(1, "rgba(255, 190, 11, 0.55)");
                ctx.fillStyle = heatGrad;
                ctx.fillRect(visL, hz.y - 26, visW, 38);
            }

            // Batched Leaping Flame Tongues (2 draw calls total instead of ~80/pit!)
            const flameStep = fastGrad ? 44 : 26;
            const startFx = Math.max(hz.x + 8, Math.floor(visL / flameStep) * flameStep);
            ctx.fillStyle = "rgba(255, 72, 0, 0.88)";
            ctx.beginPath();
            for (let fx = startFx; fx < visR - 8; fx += flameStep) {
                const fPhase = t * 2.4 + fx * 0.09;
                const flameH = 10 + Math.sin(fPhase) * 7 + Math.cos(fPhase * 1.6) * 4;
                const sway = Math.sin(fPhase * 1.3) * 5;
                const waveBaseY = hz.y + Math.sin(t * 1.8 + fx * 0.05) * 3;
                ctx.moveTo(fx - 9, waveBaseY + 6);
                ctx.quadraticCurveTo(fx - 4 + sway * 0.5, waveBaseY - flameH * 0.6, fx + sway, waveBaseY - flameH);
                ctx.quadraticCurveTo(fx + 5 + sway * 0.5, waveBaseY - flameH * 0.5, fx + 9, waveBaseY + 6);
                ctx.closePath();
            }
            ctx.fill();

            ctx.fillStyle = "rgba(255, 224, 102, 0.92)";
            ctx.beginPath();
            for (let fx = startFx; fx < visR - 8; fx += flameStep) {
                const fPhase = t * 2.4 + fx * 0.09;
                const flameH = 10 + Math.sin(fPhase) * 7 + Math.cos(fPhase * 1.6) * 4;
                const sway = Math.sin(fPhase * 1.3) * 5;
                const waveBaseY = hz.y + Math.sin(t * 1.8 + fx * 0.05) * 3;
                ctx.moveTo(fx - 5, waveBaseY + 5);
                ctx.quadraticCurveTo(fx + sway * 0.6, waveBaseY - flameH * 0.62, fx + 5, waveBaseY + 5);
                ctx.closePath();
            }
            ctx.fill();

            // Undulating Molten Magma Pool Body (viewport-clipped)
            if (fastGrad) {
                ctx.fillStyle = "#e63900";
            } else {
                const lavaGrad = ctx.createLinearGradient(0, hz.y - 4, 0, hz.y + hz.h);
                lavaGrad.addColorStop(0, "#fff3b0");
                lavaGrad.addColorStop(0.12, "#ffbe0b");
                lavaGrad.addColorStop(0.32, "#ff5400");
                lavaGrad.addColorStop(0.68, "#d00000");
                lavaGrad.addColorStop(1, "#2b0307");
                ctx.fillStyle = lavaGrad;
            }
            const waveStep = fastGrad ? 28 : 16;
            ctx.beginPath();
            ctx.moveTo(visL, hz.y + hz.h);
            ctx.lineTo(visL, hz.y + 2);
            for (let wx = visL; wx <= visR; wx += waveStep) {
                const clampedX = Math.min(wx, visR);
                const wy = hz.y + Math.sin(t * 2.1 + clampedX * 0.055) * 3.5 + Math.cos(t * 1.4 - clampedX * 0.09) * 2;
                ctx.lineTo(clampedX, wy);
            }
            ctx.lineTo(visR, hz.y + hz.h);
            ctx.closePath();
            ctx.fill();

            // White-Hot Incandescent Magma Crust Line
            ctx.strokeStyle = "#fff3b0";
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            for (let wx = visL; wx <= visR; wx += waveStep) {
                const clampedX = Math.min(wx, visR);
                const wy = hz.y + Math.sin(t * 2.1 + clampedX * 0.055) * 3.5 + Math.cos(t * 1.4 - clampedX * 0.09) * 2;
                if (wx === visL) ctx.moveTo(clampedX, wy);
                else ctx.lineTo(clampedX, wy);
            }
            ctx.stroke();

            // Viewport-Clipped Bubbling Blisters & Embers
            const bubbleCount = Math.min(fastGrad ? 6 : 12, Math.max(2, Math.floor(visW / 56)));
            for (let b = 0; b < bubbleCount; b++) {
                const cycle = (t * 0.85 + b * 1.37) % 1;
                const bx = visL + 16 + ((b * 47 + Math.sin(b * 3 + t) * 8) % Math.max(20, visW - 32));
                const by = hz.y + hz.h - 6 - cycle * Math.max(12, hz.h - 10);
                const br = 2.5 + Math.sin(cycle * Math.PI) * 3.2;

                ctx.fillStyle = cycle > 0.78 ? "#fff3b0" : "#ff9e00";
                if (fastGrad) {
                    ctx.fillRect(bx - br, by - br, br * 2, br * 2);
                    const emberY = hz.y - 4 - ((t * 18 + b * 13) % 24);
                    const emberX = bx + Math.sin(t * 2 + b) * 6;
                    ctx.fillStyle = "#ffd166";
                    ctx.fillRect(emberX - 1.5, emberY - 1.5, 3, 3);
                } else {
                    ctx.beginPath();
                    ctx.arc(bx, by, br, 0, Math.PI * 2);
                    ctx.fill();
                    const emberY = hz.y - 4 - ((t * 18 + b * 13) % 24);
                    const emberX = bx + Math.sin(t * 2 + b) * 6;
                    ctx.fillStyle = "#ffd166";
                    ctx.beginPath();
                    ctx.arc(emberX, emberY, 1.8, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        ctx.restore();
    }

    drawSubChamberZone(ctx, viewMinX, viewMaxX, renderCamY, viewMinY, viewMaxY) {
        if (!this.subChamber) return;
        const sc = this.subChamber;
        const isRiding = sc.rideState === "descending" || sc.rideState === "ascending";
        const effViewMinY = viewMinY !== undefined ? viewMinY : (renderCamY - 140);
        const effViewMaxY = viewMaxY !== undefined ? viewMaxY : (renderCamY + (this.viewH || 720) + 140);
        if (!this.inSubChamber && !isRiding && effViewMaxY < sc.y - 24) return;

        ctx.save();
        // 0. Extend dark subterranean rock buffer around/above the cavern only when inside or riding
        const fillLeft = Math.min(sc.x - 420, viewMinX - 80);
        const fillRight = Math.max(sc.x + sc.w + 420, viewMaxX + 80);
        const fillTop = (this.inSubChamber && !isRiding) ? Math.min(sc.y - 420, effViewMinY - 120) : sc.y;
        const fillBottom = Math.max(sc.y + sc.h + 240, effViewMaxY + 120);
        ctx.fillStyle = sc.themeBg0 || "#030b14";
        ctx.fillRect(fillLeft, fillTop, fillRight - fillLeft, fillBottom - fillTop);

        // 1. Deep Subterranean Cyber-Brick Cavern Backdrop (Level-Specific Biome Theme!)
        const subGradKey = `${sc.y}_${sc.h}_${sc.themeBg0 || ""}_${sc.themeBg1 || ""}_${sc.themeBg2 || ""}`;
        if (!sc._cachedBgGrad || sc._cachedBgGradKey !== subGradKey) {
            const bgGrad = ctx.createLinearGradient(0, sc.y, 0, sc.y + sc.h);
            bgGrad.addColorStop(0, sc.themeBg0 || "#030b14");
            bgGrad.addColorStop(0.5, sc.themeBg1 || "#061826");
            bgGrad.addColorStop(1, sc.themeBg2 || "#040d18");
            sc._cachedBgGrad = bgGrad;
            sc._cachedBgGradKey = subGradKey;
        }
        ctx.fillStyle = sc._cachedBgGrad;
        ctx.fillRect(sc.x, sc.y, sc.w, sc.h);

        // 2. Classic Mario Underground Brick Grid Pattern (Biome-Tinted)
        ctx.strokeStyle = sc.themeGrid || "rgba(16, 185, 129, 0.14)";
        ctx.lineWidth = 1.5;
        const brickW = 64;
        const brickH = 32;
        let rowIdx = 0;
        for (let by = sc.y + 48; by < sc.y + sc.h - 48; by += brickH) {
            const offset = (rowIdx % 2) * (brickW / 2);
            for (let bx = sc.x + offset; bx < sc.x + sc.w - brickW; bx += brickW) {
                if (bx + brickW < viewMinX || bx > viewMaxX) continue;
                ctx.strokeRect(bx, by, brickW, brickH);
            }
            rowIdx++;
        }

        // 3. Glowing Neon Biome Cavern Ceiling & Floor Trim
        ctx.strokeStyle = sc.themeBorder || "#10b981";
        ctx.lineWidth = 3;
        ctx.strokeRect(sc.x + 2, sc.y + 2, sc.w - 4, sc.h - 4);

        // 4. Live Underground Mission Objective Banner
        const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);
        const rawBanner = sc.completed
            ? "🟢 ALT PLATFORM GÖREVİ TAMAMLANDI ✓ • SAĞDAKİ ASANSÖRLE ANA BÖLÜME ÇIK ▲"
            : `🟢 ALT PLATFORM GÖREV SAHNESİ • 🎯 HEDEF: ${sc.progress || 0}/${sc.goal || 4} ★ • ÇIKIŞ: SAĞ ASANSÖR ▲`;
        const bannerText = trTxt(rawBanner);

        const bannerCenterX = Math.max(
            sc.x + 360,
            Math.min(sc.x + sc.w - 360, (viewMinX + viewMaxX) / 2)
        );
        const bannerY = sc.y + 66;
        ctx.font = "bold 14px 'Segoe UI', sans-serif";
        const bw = Math.max(380, ctx.measureText(bannerText).width + 38);
        ctx.fillStyle = "rgba(4, 18, 28, 0.92)";
        ctx.strokeStyle = sc.completed ? "#06d6a0" : "#ffd166";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(bannerCenterX - bw / 2, bannerY - 18, bw, 34, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = sc.completed ? "#06d6a0" : "#ffd166";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(bannerText, bannerCenterX, bannerY - 1);
        ctx.restore();
    }

    drawSubChamberPipes(ctx, viewMinX, viewMaxX, alpha = 1, viewMinY = -99999, viewMaxY = 99999) {
        if (!this.subChamber) return;
        const sc = this.subChamber;
        const now = performance.now();
        const pulse = Math.sin(now * 0.006) * 3.5;
        const trTxt = (msg) => (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText(msg, this.lang) : msg);
        const hideOverworldInSub = Boolean(this.inSubChamber && sc.rideState !== "descending" && sc.rideState !== "ascending");
        const shaftMinY = hideOverworldInSub ? Math.max(viewMinY, sc.y) : viewMinY;

        // 1. Draw Vertical Cyber-Elevator Guide Shafts & Magnetic Cables (2D Viewport Clipped)
        const drawElevatorShaft = (sx, topY, botY, sw, isDownShaft) => {
            if (sx + sw < viewMinX - 80 || sx > viewMaxX + 80 || botY <= topY) return;
            const visTop = Math.max(topY, shaftMinY);
            const visBot = Math.min(botY, viewMaxY);
            if (visBot <= visTop) return;
            ctx.save();
            const shaftH = visBot - visTop;
            ctx.fillStyle = "rgba(4, 15, 28, 0.72)";
            ctx.fillRect(sx + 6, visTop, sw - 12, shaftH);

            // Left & Right Steel Guide Rails
            const railColor = isDownShaft ? "#00f2fe" : "#06d6a0";
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(sx + 4, visTop, 6, shaftH);
            ctx.fillRect(sx + sw - 10, visTop, 6, shaftH);
            ctx.strokeStyle = railColor;
            ctx.lineWidth = 1.6;
            ctx.strokeRect(sx + 4, visTop, 6, shaftH);
            ctx.strokeRect(sx + sw - 10, visTop, 6, shaftH);

            // Center Hoist Cable & Cross-Braces (clipped vertically to viewport)
            ctx.strokeStyle = "rgba(148, 163, 184, 0.32)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(sx + sw / 2, visTop);
            ctx.lineTo(sx + sw / 2, visBot);
            const startRy = Math.max(topY + 24, Math.floor((visTop - (topY + 24)) / 44) * 44 + (topY + 24));
            for (let ry = startRy; ry < Math.min(botY - 12, visBot); ry += 44) {
                ctx.moveTo(sx + 10, ry);
                ctx.lineTo(sx + sw - 10, ry);
            }
            ctx.stroke();

            // Animated Directional Neon Chevrons Along Visible Shaft Span
            ctx.fillStyle = isDownShaft ? "rgba(0, 242, 254, 0.55)" : "rgba(6, 214, 160, 0.55)";
            ctx.font = "bold 11px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            const scrollOffset = ((now * 0.06) % 52) * (isDownShaft ? 1 : -1);
            const startCy = Math.max(topY + 28, Math.floor((visTop - (topY + 28)) / 52) * 52 + (topY + 28));
            for (let cy = startCy; cy < Math.min(botY - 24, visBot); cy += 52) {
                const drawY = cy + scrollOffset;
                if (drawY > visTop && drawY < visBot) {
                    ctx.fillText(isDownShaft ? "▼" : "▲", sx + sw / 2, drawY);
                }
            }
            ctx.restore();
        };

        // Left Descent Shaft (Main Stage pipeIn -> Underground pipeArrival)
        drawElevatorShaft(
            sc.pipeIn.x,
            sc.pipeIn.y + 12,
            sc.pipeArrival.y + sc.pipeArrival.h,
            sc.pipeIn.w || 62,
            true
        );
        // Right Ascent Shafts (Underground pipeOut -> Ceiling & Main Stage pipeReturn)
        drawElevatorShaft(
            sc.pipeReturn.x,
            sc.pipeReturn.y + 12,
            sc.y + 36,
            sc.pipeReturn.w || 62,
            false
        );
        drawElevatorShaft(
            sc.pipeOut.x,
            sc.y + 6,
            sc.pipeOut.y + sc.pipeOut.h,
            sc.pipeOut.w || 62,
            false
        );

        // 2. Helper to Draw Elevator Cabin Interior & Roof Header (drawn behind player)
        const fastGrad = Boolean(this.perfConfig && this.perfConfig.fastGradients);
        const drawCabinInterior = (px, py, pw, ph, badgeRaw, badgeColor, floorCode, isMovingCabin = false) => {
            if (px + pw < viewMinX - 90 || px > viewMaxX + 90 || py + ph < viewMinY - 50 || py > viewMaxY + 50) return;
            ctx.save();

            // Under-Cabin Magnetic Plasma Thruster Glow when moving
            if (isMovingCabin) {
                const thrustH = 14 + Math.sin(now * 0.04) * 5;
                if (fastGrad) {
                    ctx.fillStyle = "rgba(0, 242, 254, 0.35)";
                } else {
                    const tGrad = ctx.createLinearGradient(0, py + ph, 0, py + ph + thrustH);
                    tGrad.addColorStop(0, badgeColor || "#00f2fe");
                    tGrad.addColorStop(1, "rgba(0, 242, 254, 0)");
                    ctx.fillStyle = tGrad;
                }
                ctx.fillRect(px + 8, py + ph - 2, pw - 16, thrustH);
            }

            // Cabin Back Wall Gradient
            if (fastGrad) {
                ctx.fillStyle = "#082235";
            } else {
                const wallGrad = ctx.createLinearGradient(px, py, px, py + ph);
                wallGrad.addColorStop(0, "#0f172a");
                wallGrad.addColorStop(0.5, "#06283d");
                wallGrad.addColorStop(1, "#091e2c");
                ctx.fillStyle = wallGrad;
            }
            ctx.strokeStyle = badgeColor || "#00f2fe";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(px, py + 12, pw, ph - 12, 6);
            ctx.fill();
            ctx.stroke();

            // Interior Vertical Neon Light Strips
            ctx.fillStyle = "rgba(0, 242, 254, 0.42)";
            ctx.fillRect(px + 6, py + 18, 3, ph - 30);
            ctx.fillRect(px + pw - 9, py + 18, 3, ph - 30);

            // Interior Center Holographic Emblem
            ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
            ctx.font = "bold 18px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(floorCode.includes("▼") ? "▼" : "▲", px + pw / 2, py + ph * 0.52);

            // Heavy Steel Floor Deck Inside Cabin
            ctx.fillStyle = "#1e293b";
            ctx.strokeStyle = "#ffd166";
            ctx.lineWidth = 1.8;
            ctx.fillRect(px + 2, py + ph - 10, pw - 4, 9);
            ctx.strokeRect(px + 2, py + ph - 10, pw - 4, 9);

            // Top Digital Elevator Header & Floor Display
            ctx.fillStyle = "#090d16";
            ctx.strokeStyle = badgeColor || "#00f2fe";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(px - 3, py, pw + 6, 15, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = badgeColor || "#00f2fe";
            ctx.font = "bold 9.5px 'Segoe UI', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(floorCode, px + pw / 2, py + 7.5);

            // Floating Localized Status Badge Above Elevator Cabin
            if (badgeRaw) {
                const labelTxt = trTxt(badgeRaw);
                ctx.font = "bold 11.5px 'Segoe UI', sans-serif";
                const tw = ctx.measureText(labelTxt).width + 18;
                const bx = px + pw / 2;
                const by = py - 16 + (isMovingCabin ? 0 : pulse);

                ctx.fillStyle = "rgba(6, 18, 30, 0.92)";
                ctx.strokeStyle = badgeColor || "#00f2fe";
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.roundRect(bx - tw / 2, by - 12, tw, 22, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = badgeColor || "#6ee7b7";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(labelTxt, bx, by - 1);
            }
            ctx.restore();
        };

        const isDesc = sc.rideState === "descending";
        const isAsc = sc.rideState === "ascending";

        // Station 1: Main Stage Descent Elevator (pipeIn — always reusable)
        if (!isDesc && !hideOverworldInSub) {
            const inBadge = sc.completed ? "✓ ALT GÖREV TAMAM • TEKRAR İN ▼" : "🛗 ALT BÖLÜM ASANSÖRÜ ▼";
            const inColor = sc.completed ? "#06d6a0" : "#00f2fe";
            drawCabinInterior(sc.pipeIn.x, sc.pipeIn.y, sc.pipeIn.w || 62, sc.pipeIn.h || 72, inBadge, inColor, "▼ B1", false);
        }

        // Station 2: Main Stage Return Elevator (pipeReturn)
        if (!isAsc && !hideOverworldInSub) {
            drawCabinInterior(sc.pipeReturn.x, sc.pipeReturn.y, sc.pipeReturn.w || 62, sc.pipeReturn.h || 72, "🛗 ÇIKIŞ ASANSÖRÜ ▲", "#10b981", "▲ M1", false);
        }

        // Station 3: Underground Arrival Elevator (pipeArrival)
        if (!isDesc) {
            drawCabinInterior(sc.pipeArrival.x, sc.pipeArrival.y, sc.pipeArrival.w || 62, sc.pipeArrival.h || 72, "🛗 İNİŞ ASANSÖRÜ", "#00f2fe", "▼ B1", false);
        }

        // Station 4: Underground Exit Elevator (pipeOut)
        if (!isAsc) {
            const outBadge = sc.completed ? "🛗 ▲ ANA BÖLÜME ÇIK ▲" : "🎯 GÖREVİ BİTİR & ASANSÖRE BİN";
            const outColor = sc.completed ? "#06d6a0" : "#ffd166";
            drawCabinInterior(sc.pipeOut.x, sc.pipeOut.y, sc.pipeOut.w || 62, sc.pipeOut.h || 72, outBadge, outColor, "▲ M1", false);
        }

        // Active Moving Elevator Cabin (during Descent or Ascent)
        if (isDesc || isAsc) {
            const prevX = sc.prevCabinX !== undefined ? sc.prevCabinX : sc.cabinX;
            const prevY = sc.prevCabinY !== undefined ? sc.prevCabinY : sc.cabinY;
            const rx = prevX + (sc.cabinX - prevX) * alpha;
            const ry = prevY + (sc.cabinY - prevY) * alpha;
            const movBadge = isDesc
                ? "🛗 ASANSÖR KABİNİ ALT BÖLÜME İNİYOR... ▼"
                : "🛗 ÇIKIŞ ASANSÖRÜ ANA BÖLÜME ÇIKIYOR... ▲";
            const movColor = isDesc ? "#00f2fe" : "#06d6a0";
            const movCode = isDesc ? "▼ B1" : "▲ M1";
            drawCabinInterior(rx, ry, 62, 72, movBadge, movColor, movCode, true);
        }
    }

    drawSubChamberElevatorFrontOverlay(ctx, viewMinX, viewMaxX, alpha = 1, viewMinY = -99999, viewMaxY = 99999) {
        if (!this.subChamber) return;
        const sc = this.subChamber;
        const fastTiles = Boolean(this.perfConfig && this.perfConfig.fastTiles);

        const drawDoors = (px, py, pw, ph, doorOpenRatio, frameColor) => {
            if (px + pw < viewMinX - 80 || px > viewMaxX + 80 || py + ph < viewMinY - 40 || py > viewMaxY + 40) return;
            ctx.save();
            const openRatio = Math.max(0, Math.min(1, doorOpenRatio));
            const maxPanelW = (pw - 8) / 2;
            const panelW = Math.max(4, maxPanelW * (1 - openRatio * 0.82));
            const doorTop = py + 15;
            const doorH = ph - 25;

            // Left & Right Sliding Armored Glass Doors
            ctx.fillStyle = "rgba(0, 242, 254, 0.22)";
            ctx.strokeStyle = frameColor || "#00f2fe";
            ctx.lineWidth = 1.6;
            ctx.fillRect(px + 4, doorTop, panelW, doorH);
            ctx.strokeRect(px + 4, doorTop, panelW, doorH);
            ctx.fillRect(px + pw - 4 - panelW, doorTop, panelW, doorH);
            ctx.strokeRect(px + pw - 4 - panelW, doorTop, panelW, doorH);

            // Outer Cabin Frame Highlight
            ctx.strokeStyle = frameColor || "#00f2fe";
            ctx.lineWidth = 2.2;
            if (fastTiles) {
                ctx.strokeRect(px, py + 12, pw, ph - 12);
            } else {
                ctx.beginPath();
                ctx.roundRect(px, py + 12, pw, ph - 12, 6);
                ctx.stroke();
            }
            ctx.restore();
        };

        const isDesc = sc.rideState === "descending";
        const isAsc = sc.rideState === "ascending";
        const hideOverworldInSub = Boolean(this.inSubChamber && !isDesc && !isAsc);

        if (isDesc || isAsc) {
            const prevX = sc.prevCabinX !== undefined ? sc.prevCabinX : sc.cabinX;
            const prevY = sc.prevCabinY !== undefined ? sc.prevCabinY : sc.cabinY;
            const rx = prevX + (sc.cabinX - prevX) * alpha;
            const ry = prevY + (sc.cabinY - prevY) * alpha;
            drawDoors(rx, ry, 62, 72, sc.doorOpen ?? 0, isDesc ? "#00f2fe" : "#06d6a0");
        } else {
            if (!hideOverworldInSub) {
                drawDoors(sc.pipeIn.x, sc.pipeIn.y, sc.pipeIn.w || 62, sc.pipeIn.h || 72, 1, sc.completed ? "#06d6a0" : "#00f2fe");
                drawDoors(sc.pipeReturn.x, sc.pipeReturn.y, sc.pipeReturn.w || 62, sc.pipeReturn.h || 72, 1, "#10b981");
            }
            drawDoors(sc.pipeArrival.x, sc.pipeArrival.y, sc.pipeArrival.w || 62, sc.pipeArrival.h || 72, 1, "#00f2fe");
            drawDoors(sc.pipeOut.x, sc.pipeOut.y, sc.pipeOut.w || 62, sc.pipeOut.h || 72, sc.completed ? 1 : 0.35, sc.completed ? "#06d6a0" : "#ffd166");
        }
    }

    draw(alpha = 1) {
        const ctx = this.ctx;
        const rs = this._effectiveRenderScale || this.renderScale || 1;
        if (this.state !== "playing") {
            const frozenKey = `${this.state}_${this.selectedWorldFilter}_${this.isAct2Mode}_${this.isTrollMode}_${this.canvas.width}_${this.canvas.height}`;
            if (!this._mapBgDirty && this._lastFrozenDrawKey === frozenKey) {
                return;
            }
            this._mapBgDirty = false;
            this._lastFrozenDrawKey = frozenKey;
        } else {
            this._lastFrozenDrawKey = "";
        }

        const sx = this.viewW ? (this.canvas.width / this.viewW) : rs;
        const sy = this.viewH ? (this.canvas.height / this.viewH) : rs;
        ctx.setTransform(sx, 0, 0, sy, 0, 0);
        this.drawBackground(ctx);

        if (this.state === "map") return;

        const fastTiles = Boolean(this.perfConfig && this.perfConfig.fastTiles);
        const fastGradients = Boolean(this.perfConfig && this.perfConfig.fastGradients);
        const allowShadowBlur = Boolean(this.perfConfig && this.perfConfig.allowShadowBlur);

        ctx.save();
        const shakeX = (Math.random() - 0.5) * this.camera.shake;
        const shakeY = (Math.random() - 0.5) * this.camera.shake;
        const prevCamX = this.camera.prevX !== undefined ? this.camera.prevX : this.camera.x;
        const prevCamY = this.camera.prevY !== undefined ? this.camera.prevY : (this.camera.y || 0);
        const renderCamX = prevCamX + (this.camera.x - prevCamX) * alpha;
        const renderCamY = prevCamY + ((this.camera.y || 0) - prevCamY) * alpha;
        ctx.translate(-Math.round(renderCamX * rs) / rs + shakeX, -Math.round(renderCamY * rs) / rs + shakeY);

        const viewMinX = renderCamX - 160;
        const viewMaxX = renderCamX + (this.viewW || 1280) + 160;
        const viewMinY = renderCamY - 140;
        const viewMaxY = renderCamY + (this.viewH || 720) + 140;
        const isRidingSubNow = Boolean(this.subChamber && (this.subChamber.rideState === "descending" || this.subChamber.rideState === "ascending"));
        const hideOverworldInSub = Boolean(this.inSubChamber && this.subChamber && !isRidingSubNow);
        const subCutY = this.subChamber ? (this.subChamber.y - 20) : 99999;

        this.drawSubChamberZone(ctx, viewMinX, viewMaxX, renderCamY, viewMinY, viewMaxY);

        const d = LANG_DICT[this.lang] || LANG_DICT.en || LANG_DICT.tr;
        for (const gz of (this.gravityZones || [])) {
            if (hideOverworldInSub && gz.y + gz.h < subCutY) continue;
            if (gz.x + gz.w < viewMinX || gz.x > viewMaxX || gz.y + gz.h < viewMinY || gz.y > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = "rgba(181, 55, 242, 0.12)";
            ctx.strokeStyle = "rgba(181, 55, 242, 0.45)";
            ctx.lineWidth = 2;
            ctx.fillRect(gz.x, gz.y, gz.w, gz.h);
            ctx.strokeRect(gz.x, gz.y, gz.w, gz.h);

            ctx.fillStyle = "rgba(224, 170, 255, 0.5)";
            ctx.font = "bold 13px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(d.lowGravityText || "🌌 DÜŞÜK YERÇEKİMİ ALANI", gz.x + gz.w / 2, gz.y + 24);
            ctx.restore();
        }

        // 🌀 Draw Industrial Wind Turbine Fans & Directional Airstream Zones (Rüzgar Fanları)
        if (this.windZones) {
            const wt = performance.now() * 0.006;
            const drawTurbineRotor = (cx, cy, radius, bladeAngle) => {
                ctx.save();
                ctx.translate(cx, cy);
                // Outer armored fan ring
                ctx.fillStyle = "#0f172a";
                ctx.strokeStyle = "#00f2fe";
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.arc(0, 0, radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.rotate(bladeAngle);
                if (fastTiles) {
                    const bw = radius * 0.85;
                    const bh = Math.max(3, radius * 0.28);
                    ctx.fillStyle = "#00f2fe";
                    ctx.fillRect(-bw, -bh / 2, bw * 2, bh);
                    ctx.fillStyle = "#38bdf8";
                    ctx.fillRect(-bh / 2, -bw, bh, bw * 2);
                } else {
                    for (let b = 0; b < 6; b++) {
                        ctx.rotate(Math.PI / 3);
                        ctx.fillStyle = b % 2 === 0 ? "#00f2fe" : "#38bdf8";
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.quadraticCurveTo(radius * 0.45, -radius * 0.28, radius * 0.86, -radius * 0.12);
                        ctx.lineTo(radius * 0.86, radius * 0.16);
                        ctx.closePath();
                        ctx.fill();
                    }
                }

                // Center Hub Cap
                ctx.fillStyle = "#ffd166";
                ctx.beginPath();
                ctx.arc(0, 0, Math.max(4, radius * 0.24), 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            };

            for (const wz of this.windZones) {
                if (hideOverworldInSub && wz.y + wz.h < subCutY) continue;
                if (wz.x + wz.w < viewMinX || wz.x > viewMaxX || wz.y + wz.h < viewMinY || wz.y > viewMaxY) continue;
                ctx.save();
                const fx = wz.forceX || 0;
                const fy = wz.forceY !== undefined ? wz.forceY : -0.68;
                const isHorizontalPrimary = wz.fanSide === "left" || wz.fanSide === "right" || (Math.abs(fx) >= 0.28 && Math.abs(fy) < 0.25);

                // 1. Glowing Directional Wind Tunnel Background
                if (fastGradients) {
                    ctx.fillStyle = "rgba(0, 242, 254, 0.16)";
                } else {
                    let wGrad;
                    if (isHorizontalPrimary) {
                        wGrad = fx >= 0
                            ? ctx.createLinearGradient(wz.x, 0, wz.x + wz.w, 0)
                            : ctx.createLinearGradient(wz.x + wz.w, 0, wz.x, 0);
                    } else {
                        wGrad = ctx.createLinearGradient(0, wz.y + wz.h, 0, wz.y);
                    }
                    wGrad.addColorStop(0, "rgba(0, 242, 254, 0.36)");
                    wGrad.addColorStop(0.55, "rgba(56, 189, 248, 0.18)");
                    wGrad.addColorStop(1, "rgba(0, 242, 254, 0.04)");
                    ctx.fillStyle = wGrad;
                }
                ctx.fillRect(wz.x, wz.y, wz.w, wz.h);

                ctx.strokeStyle = "rgba(0, 242, 254, 0.45)";
                ctx.lineWidth = 1.8;
                ctx.strokeRect(wz.x, wz.y, wz.w, wz.h);

                // 2. Animated Wind Stream Ribbons & Directional Arrows
                ctx.strokeStyle = "rgba(186, 230, 253, 0.78)";
                ctx.lineWidth = 2.4;
                if (isHorizontalPrimary) {
                    const dir = fx >= 0 ? 1 : -1;
                    ctx.beginPath();
                    for (let r = 0; r < 4; r++) {
                        const ry = wz.y + 22 + (r * Math.max(24, wz.h - 44)) / 3;
                        const prog = (wt * 1.6 + r * 0.25) % 1;
                        const rx = dir > 0
                            ? wz.x + prog * (wz.w - 40)
                            : wz.x + wz.w - prog * (wz.w - 40);
                        ctx.moveTo(rx, ry);
                        ctx.lineTo(rx + dir * 42, ry);
                    }
                    ctx.stroke();

                    // Bold directional chevrons showing exact push direction
                    ctx.fillStyle = "#ffd166";
                    ctx.font = "bold 13px sans-serif";
                    ctx.textAlign = "center";
                    const rawArrowStr = dir > 0 ? "🌀 RÜZGAR FANI İTİYOR >>>" : "<<< 🌀 RÜZGAR FANI İTİYOR";
                    const arrowStr = typeof window.translateMarinextGameText === "function"
                        ? window.translateMarinextGameText(rawArrowStr, this.lang)
                        : rawArrowStr;
                    ctx.fillText(arrowStr, wz.x + wz.w / 2, wz.y + 22);
                    ctx.fillStyle = "rgba(0, 242, 254, 0.9)";
                    ctx.font = "bold 15px sans-serif";
                    ctx.fillText(dir > 0 ? ">>>   >>>   >>>" : "<<<   <<<   <<<", wz.x + wz.w / 2, wz.y + wz.h / 2);

                    // Side-Mounted Giant Industrial Wind Fan Unit
                    const fanX = dir > 0 ? wz.x + 18 : wz.x + wz.w - 18;
                    ctx.fillStyle = "#1e293b";
                    ctx.strokeStyle = "#ffd166";
                    ctx.lineWidth = 2.5;
                    if (fastTiles) {
                        ctx.fillRect(fanX - 16, wz.y + 8, 32, wz.h - 16);
                        ctx.strokeRect(fanX - 16, wz.y + 8, 32, wz.h - 16);
                    } else {
                        ctx.beginPath();
                        ctx.roundRect(fanX - 16, wz.y + 8, 32, wz.h - 16, 8);
                        ctx.fill();
                        ctx.stroke();
                    }

                    const fanCount = Math.max(1, Math.min(3, Math.floor((wz.h - 20) / 56)));
                    for (let f = 0; f < fanCount; f++) {
                        const fyPos = wz.y + (wz.h / (fanCount + 1)) * (f + 1);
                        drawTurbineRotor(fanX, fyPos, 18, wt * 4.5 * dir + f);
                    }
                } else {
                    // Updraft + Diagonal Wind Stream Lines (batched single stroke)
                    ctx.beginPath();
                    for (let s = 0; s < 5; s++) {
                        const baseSx = wz.x + 20 + (s * Math.max(24, wz.w - 40)) / 4;
                        const progress = (wt * 1.55 + s * 0.21) % 1;
                        const sy = wz.y + wz.h - 32 - progress * (wz.h - 40);
                        const driftX = fx * 95 * progress;
                        ctx.moveTo(baseSx + driftX, sy);
                        ctx.lineTo(baseSx + driftX + fx * 28, Math.max(wz.y + 6, sy - 38));
                    }
                    ctx.stroke();

                    // Bold Updraft + Side Push Chevrons inside the Wind Zone
                    ctx.fillStyle = "rgba(0, 242, 254, 0.92)";
                    ctx.font = "bold 14px sans-serif";
                    ctx.textAlign = "center";
                    const rawMidChevron = fx > 0.12 ? "▲▲ SAĞA & YUKARI RÜZGAR İTİŞİ >>>" : (fx < -0.12 ? "<<< SOLA & YUKARI RÜZGAR İTİŞİ ▲▲" : "▲ ▲ ▲ YUKARI RÜZGAR İTİŞİ ▲ ▲ ▲");
                    const midChevron = typeof window.translateMarinextGameText === "function"
                        ? window.translateMarinextGameText(rawMidChevron, this.lang)
                        : rawMidChevron;
                    ctx.fillText(midChevron, wz.x + wz.w / 2, wz.y + Math.min(90, wz.h * 0.35));
                    ctx.fillText("▲   ▲   ▲", wz.x + wz.w / 2, wz.y + Math.min(160, wz.h * 0.62));

                    // Bottom-Mounted Giant Industrial Updraft Turbine Fan Housing
                    const housingH = 30;
                    const housingY = wz.y + wz.h - housingH;
                    ctx.fillStyle = "#0f172a";
                    ctx.strokeStyle = "#00f2fe";
                    ctx.lineWidth = 2.5;
                    if (fastTiles) {
                        ctx.fillRect(wz.x + 4, housingY, wz.w - 8, housingH);
                        ctx.strokeRect(wz.x + 4, housingY, wz.w - 8, housingH);
                    } else {
                        ctx.beginPath();
                        ctx.roundRect(wz.x + 4, housingY, wz.w - 8, housingH, 8);
                        ctx.fill();
                        ctx.stroke();
                    }

                    // Yellow hazard top rim on fan housing
                    ctx.fillStyle = "#ffd166";
                    ctx.fillRect(wz.x + 10, housingY, wz.w - 20, 4);

                    // Spinning Turbine Rotors along the bottom fan deck
                    const numFans = Math.max(2, Math.min(4, Math.floor(wz.w / 68)));
                    for (let f = 0; f < numFans; f++) {
                        const fanCx = wz.x + (wz.w / (numFans + 1)) * (f + 1);
                        drawTurbineRotor(fanCx, housingY + housingH / 2 + 1, 13, wt * 4.8 + f * 0.9);
                    }

                    // If there is also horizontal wind push (fx !== 0), draw a Side Booster Fan on the source edge!
                    if (Math.abs(fx) >= 0.06) {
                        const sideX = fx > 0 ? wz.x + 14 : wz.x + wz.w - 14;
                        const sideY = wz.y + wz.h * 0.52;
                        ctx.fillStyle = "#1e293b";
                        ctx.strokeStyle = "#ffd166";
                        ctx.lineWidth = 2;
                        if (fastTiles) {
                            ctx.fillRect(sideX - 14, sideY - 34, 28, 68);
                            ctx.strokeRect(sideX - 14, sideY - 34, 28, 68);
                        } else {
                            ctx.beginPath();
                            ctx.roundRect(sideX - 14, sideY - 34, 28, 68, 7);
                            ctx.fill();
                            ctx.stroke();
                        }
                        drawTurbineRotor(sideX, sideY - 14, 12, wt * 4.6);
                        drawTurbineRotor(sideX, sideY + 14, 12, -wt * 4.6);
                    }

                    // Clear Label Badge on the Fan Unit
                    ctx.fillStyle = "#ffd166";
                    ctx.font = "bold 11.5px sans-serif";
                    ctx.textAlign = "center";
                    const fanLbl = typeof window.translateMarinextGameText === "function"
                        ? window.translateMarinextGameText("🌀 DEV RÜZGAR FANI", this.lang)
                        : "🌀 DEV RÜZGAR FANI";
                    ctx.fillText(fanLbl, wz.x + wz.w / 2, housingY - 6);
                }
                ctx.restore();
            }
        }

        if (this.signs && this.signs.length > 0) {
            ctx.font = "600 14px 'Segoe UI', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.lineWidth = 1.5;
            for (const sg of this.signs) {
                if (hideOverworldInSub && sg.y < subCutY) continue;
                if (sg.x + 260 < viewMinX || sg.x - 260 > viewMaxX || sg.y + 30 < viewMinY || sg.y - 30 > viewMaxY) continue;
                const signTxt = this.getLocalizedSignText(sg);
                if (!sg._cachedW || sg._cachedTxt !== signTxt) {
                    sg._cachedW = ctx.measureText(signTxt).width + 26;
                    sg._cachedTxt = signTxt;
                }
                const tw = sg._cachedW;
                const boxX = Math.max(8, sg.x - tw / 2);
                ctx.fillStyle = "rgba(10, 14, 30, 0.82)";
                ctx.strokeStyle = "rgba(0, 242, 254, 0.4)";
                if (fastTiles) {
                    ctx.fillRect(boxX, sg.y - 18, tw, 34);
                    ctx.strokeRect(boxX, sg.y - 18, tw, 34);
                } else {
                    ctx.beginPath();
                    ctx.roundRect(boxX, sg.y - 18, tw, 34, 8);
                    ctx.fill();
                    ctx.stroke();
                }
                ctx.fillStyle = "#d9f8ff";
                ctx.fillText(signTxt, boxX + tw / 2, sg.y - 1);
            }
        }

        for (const hz of this.hazards) {
            if (hideOverworldInSub && hz.y + hz.h < subCutY) continue;
            if (hz.x + hz.w < viewMinX || hz.x > viewMaxX || hz.y + hz.h + 40 < viewMinY || hz.y - 40 > viewMaxY) continue;
            this.drawHazardZone(ctx, hz, viewMinX, viewMaxX);
        }

        const themeColor = this.levelInfo ? this.levelInfo.themeColor : "#00f2fe";
        if (fastTiles) {
            ctx.lineWidth = 2.5;
            ctx.font = "bold 11px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "alphabetic";
            for (const s of this.solids) {
                if (hideOverworldInSub && s.y + s.h < subCutY) continue;
                if (s.x + s.w < viewMinX || s.x > viewMaxX || s.y + s.h < viewMinY || s.y > viewMaxY) continue;
                const isIce = s.surfaceType === "ice";
                const isBoost = s.surfaceType === "boost";
                const strokeCol = s.type === "wall" ? "#b537f2" : (isIce ? "#90e0ef" : (isBoost ? "#ffd166" : themeColor));
                ctx.fillStyle = isIce ? "#0a2239" : (isBoost ? "#191528" : "#0b0e1f");
                ctx.strokeStyle = strokeCol;
                ctx.fillRect(s.x, s.y, s.w, s.h);
                ctx.strokeRect(s.x, s.y, s.w, s.h);

                ctx.fillStyle = strokeCol;
                ctx.fillRect(s.x + 2, s.y, s.w - 4, isIce || isBoost ? 6 : 4);
                if (isIce) {
                    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
                    ctx.fillRect(s.x + 8, s.y + 1, Math.max(12, s.w - 16), 2);
                } else if (isBoost) {
                    ctx.fillStyle = "#06d6a0";
                    for (let bx = s.x + 28; bx < s.x + s.w - 20; bx += 56) {
                        ctx.fillText("»»»", bx, s.y + 16);
                    }
                }
            }
        } else {
            for (const s of this.solids) {
                if (hideOverworldInSub && s.y + s.h < subCutY) continue;
                if (s.x + s.w < viewMinX || s.x > viewMaxX || s.y + s.h < viewMinY || s.y > viewMaxY) continue;
                ctx.save();
                const isIce = s.surfaceType === "ice";
                const isBoost = s.surfaceType === "boost";
                ctx.fillStyle = isIce ? "#0a2239" : (isBoost ? "#191528" : "#0b0e1f");
                ctx.strokeStyle = s.type === "wall" ? "#b537f2" : (isIce ? "#90e0ef" : (isBoost ? "#ffd166" : themeColor));
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.roundRect(s.x, s.y, s.w, s.h, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = ctx.strokeStyle;
                ctx.fillRect(s.x + 2, s.y, s.w - 4, isIce || isBoost ? 6 : 4);
                if (isIce) {
                    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
                    ctx.fillRect(s.x + 8, s.y + 1, Math.max(12, s.w - 16), 2);
                } else if (isBoost) {
                    ctx.fillStyle = "#06d6a0";
                    ctx.font = "bold 11px sans-serif";
                    ctx.textAlign = "center";
                    for (let bx = s.x + 28; bx < s.x + s.w - 20; bx += 56) {
                        ctx.fillText("»»»", bx, s.y + 16);
                    }
                }
                ctx.restore();
            }
        }

        // Subterranean cyber-bedrock extension on tall unfolded foldable/tablet screens (keeps ground solid below y=720 while leaving pit chasms open)
        if (((this.viewH || 720) > 720 || isRidingSubNow) && !hideOverworldInSub && viewMaxY > 712 && this.solids) {
            const abyssTop = 716;
            const maxBedrockY = this.subChamber ? Math.min(viewMaxY + 24, this.subChamber.y) : (viewMaxY + 24);
            const abyssH = Math.max(0, Math.ceil(maxBedrockY - abyssTop));
            if (abyssH > 0) {
                ctx.fillStyle = "rgba(4, 6, 16, 0.78)";
                ctx.fillRect(viewMinX, abyssTop, viewMaxX - viewMinX, abyssH);
            }
            for (const s of this.solids) {
                if (s.isTrollTrapFloor || s.type === "wall") continue;
                if (s.x + s.w < viewMinX || s.x > viewMaxX) continue;
                if (s.y < 11.5 * window.TILE_SIZE || s.y + s.h < 680) continue;
                const colTop = Math.max(abyssTop - 4, s.y + s.h - 2);
                const colH = Math.max(0, maxBedrockY - colTop);
                if (colH <= 0) continue;
                ctx.fillStyle = "#090d1e";
                ctx.fillRect(s.x, colTop, s.w, colH);
                ctx.strokeStyle = "rgba(0, 242, 254, 0.22)";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(s.x + 1, colTop);
                ctx.lineTo(s.x + 1, colTop + colH);
                ctx.moveTo(s.x + s.w - 1, colTop);
                ctx.lineTo(s.x + s.w - 1, colTop + colH);
                for (let sy = colTop + 24; sy < colTop + colH - 12; sy += 38) {
                    ctx.moveTo(s.x + 10, sy);
                    ctx.lineTo(s.x + s.w - 10, sy);
                }
                ctx.stroke();
            }
        }

        this.drawAct2BeforePlayer(ctx, viewMinX, viewMaxX, viewMinY, viewMaxY);

        // 🛗 Draw Cyber-Elevator Shafts & Cabins (Hareketli Asansör Kabinleri & Ray Şaftları)
        this.drawSubChamberPipes(ctx, viewMinX, viewMaxX, alpha, viewMinY, viewMaxY);

        // 🚀 Draw 3D Cyber-Hydraulic Super Trampolines (Süper Trambolinler)
        if (this.jumpPads) {
            const jt = performance.now() * 0.006;
            for (const jp of this.jumpPads) {
                const padW = jp.w || 58;
                const padH = jp.h || 22;
                if (hideOverworldInSub && jp.y + padH < subCutY) continue;
                if (jp.x + padW < viewMinX || jp.x > viewMaxX || jp.y + padH + 20 < viewMinY || jp.y - 30 > viewMaxY) continue;
                ctx.save();
                const bottomY = jp.y + padH;
                const lift = jp.anim > 0 ? Math.sin((jp.anim / 22) * Math.PI) * 16 : Math.sin(jt) * 1.5;
                const topPlateY = jp.y - lift;

                // 1. Heavy Anchored Steel Base Plate
                ctx.fillStyle = "#0f172a";
                ctx.strokeStyle = "#38bdf8";
                ctx.lineWidth = 2;
                if (fastTiles) {
                    ctx.fillRect(jp.x + 2, bottomY - 7, padW - 4, 7);
                    ctx.strokeRect(jp.x + 2, bottomY - 7, padW - 4, 7);
                } else {
                    ctx.beginPath();
                    ctx.roundRect(jp.x + 2, bottomY - 7, padW - 4, 7, 3);
                    ctx.fill();
                    ctx.stroke();
                }

                // 2. Dual Glowing Zig-Zag Steel Coil Springs + Center Hydraulic Piston
                ctx.fillStyle = "rgba(0, 242, 254, 0.35)";
                ctx.fillRect(jp.x + padW / 2 - 4, topPlateY + 6, 8, Math.max(4, bottomY - 6 - (topPlateY + 6)));

                ctx.strokeStyle = jp.anim > 0 ? "#ffd166" : "#00f2fe";
                ctx.lineWidth = 2.6;
                const springCols = [jp.x + 13, jp.x + padW - 13];
                for (const sx of springCols) {
                    const topSy = topPlateY + 7;
                    const botSy = bottomY - 7;
                    const span = Math.max(6, botSy - topSy);
                    ctx.beginPath();
                    ctx.moveTo(sx, botSy);
                    ctx.lineTo(sx - 6, botSy - span * 0.25);
                    ctx.lineTo(sx + 6, botSy - span * 0.5);
                    ctx.lineTo(sx - 6, botSy - span * 0.75);
                    ctx.lineTo(sx, topSy);
                    ctx.stroke();
                }

                // 3. Curved Neon-Emerald & Gold Bounce Cushion
                if (fastGradients) {
                    ctx.fillStyle = "#06d6a0";
                } else {
                    const padGrad = ctx.createLinearGradient(jp.x, topPlateY, jp.x + padW, topPlateY);
                    padGrad.addColorStop(0, "#059669");
                    padGrad.addColorStop(0.5, "#06d6a0");
                    padGrad.addColorStop(1, "#059669");
                    ctx.fillStyle = padGrad;
                }
                ctx.strokeStyle = jp.anim > 0 ? "#ffffff" : "#ffd166";
                ctx.lineWidth = 2.5;
                if (fastTiles) {
                    ctx.fillRect(jp.x - 2, topPlateY, padW + 4, 10);
                    ctx.strokeRect(jp.x - 2, topPlateY, padW + 4, 10);
                } else {
                    ctx.beginPath();
                    ctx.roundRect(jp.x - 2, topPlateY, padW + 4, 10, 5);
                    ctx.fill();
                    ctx.stroke();
                }

                // Energy core stripe & upward launch chevron
                ctx.fillStyle = "#ffd166";
                ctx.font = "bold 9.5px sans-serif";
                ctx.textAlign = "center";
                const supLbl = typeof window.translateMarinextGameText === "function"
                    ? window.translateMarinextGameText("▲ SÜPER ▲", this.lang)
                    : "▲ SÜPER ▲";
                ctx.fillText(supLbl, jp.x + padW / 2, topPlateY - 4);

                // Expanding shockwave ring when bouncing
                if (jp.anim > 0) {
                    const prog = 1 - jp.anim / 22;
                    ctx.strokeStyle = `rgba(6, 214, 160, ${Math.max(0, 1 - prog)})`;
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.ellipse(jp.x + padW / 2, topPlateY, (padW * 0.55) + prog * 26, 6 + prog * 12, 0, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.restore();
            }
        }

        // ⚡ Draw Timed Laser Gates (Lazer Kapıları)
        if (this.laserGates) {
            for (const lg of this.laserGates) {
                if (hideOverworldInSub && lg.y + lg.h < subCutY) continue;
                if (lg.x + lg.w < viewMinX || lg.x > viewMaxX || lg.y + lg.h < viewMinY || lg.y > viewMaxY) continue;
                ctx.save();
                ctx.fillStyle = "#1e293b";
                ctx.strokeStyle = "#ff0055";
                ctx.lineWidth = 2;
                ctx.fillRect(lg.x - 4, lg.y, lg.w + 8, 12);
                ctx.strokeRect(lg.x - 4, lg.y, lg.w + 8, 12);
                ctx.fillRect(lg.x - 4, lg.y + lg.h - 12, lg.w + 8, 12);
                ctx.strokeRect(lg.x - 4, lg.y + lg.h - 12, lg.w + 8, 12);

                if (lg.active) {
                    ctx.strokeStyle = "#ff0055";
                    ctx.lineWidth = 8;
                    ctx.beginPath();
                    ctx.moveTo(lg.x + lg.w / 2, lg.y + 12);
                    ctx.lineTo(lg.x + lg.w / 2, lg.y + lg.h - 12);
                    ctx.stroke();

                    ctx.strokeStyle = "#ffffff";
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.moveTo(lg.x + lg.w / 2, lg.y + 12);
                    ctx.lineTo(lg.x + lg.w / 2, lg.y + lg.h - 12);
                    ctx.stroke();
                } else if (lg.warning) {
                    ctx.strokeStyle = "rgba(255, 0, 85, 0.45)";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(lg.x + lg.w / 2, lg.y + 12);
                    ctx.lineTo(lg.x + lg.w / 2, lg.y + lg.h - 12);
                    ctx.stroke();
                }
                ctx.restore();
            }
        }

        if (fastTiles) {
            ctx.lineWidth = 2.5;
            for (const mp of this.movingPlatforms) {
                const mpx = (mp.prevX !== undefined ? mp.prevX : mp.x) + (mp.x - (mp.prevX !== undefined ? mp.prevX : mp.x)) * alpha;
                const mpy = (mp.prevY !== undefined ? mp.prevY : mp.y) + (mp.y - (mp.prevY !== undefined ? mp.prevY : mp.y)) * alpha;
                if (hideOverworldInSub && mpy + mp.h < subCutY) continue;
                if (mpx + mp.w < viewMinX || mpx > viewMaxX || mpy + mp.h < viewMinY || mpy > viewMaxY) continue;
                ctx.fillStyle = "#171c3a";
                ctx.strokeStyle = "#06d6a0";
                ctx.fillRect(mpx, mpy, mp.w, mp.h);
                ctx.strokeRect(mpx, mpy, mp.w, mp.h);
            }
            for (const cp of this.crumblePlatforms) {
                if (hideOverworldInSub && cp.y + cp.h < subCutY) continue;
                if (cp.state === "gone" || cp.x + cp.w < viewMinX || cp.x > viewMaxX || cp.y + cp.h < viewMinY || cp.y > viewMaxY) continue;
                const jitterX = cp.state === "shaking" ? (Math.random() - 0.5) * 6 : 0;
                ctx.fillStyle = "#2b1d28";
                ctx.strokeStyle = cp.state === "shaking" ? "#ff2a85" : "#ffd166";
                ctx.fillRect(cp.x + jitterX, cp.y, cp.w, cp.h);
                ctx.strokeRect(cp.x + jitterX, cp.y, cp.w, cp.h);
            }
        } else {
            for (const mp of this.movingPlatforms) {
                const mpx = (mp.prevX !== undefined ? mp.prevX : mp.x) + (mp.x - (mp.prevX !== undefined ? mp.prevX : mp.x)) * alpha;
                const mpy = (mp.prevY !== undefined ? mp.prevY : mp.y) + (mp.y - (mp.prevY !== undefined ? mp.prevY : mp.y)) * alpha;
                if (hideOverworldInSub && mpy + mp.h < subCutY) continue;
                if (mpx + mp.w < viewMinX || mpx > viewMaxX || mpy + mp.h < viewMinY || mpy > viewMaxY) continue;
                ctx.save();
                ctx.fillStyle = "#171c3a";
                ctx.strokeStyle = "#06d6a0";
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.roundRect(mpx, mpy, mp.w, mp.h, 8);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }

            for (const cp of this.crumblePlatforms) {
                if (hideOverworldInSub && cp.y + cp.h < subCutY) continue;
                if (cp.state === "gone" || cp.x + cp.w < viewMinX || cp.x > viewMaxX || cp.y + cp.h < viewMinY || cp.y > viewMaxY) continue;
                ctx.save();
                const jitterX = cp.state === "shaking" ? (Math.random() - 0.5) * 6 : 0;
                ctx.fillStyle = "#2b1d28";
                ctx.strokeStyle = cp.state === "shaking" ? "#ff2a85" : "#ffd166";
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.roundRect(cp.x + jitterX, cp.y, cp.w, cp.h, 6);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
        }

        for (const st of this.stalactites) {
            if (hideOverworldInSub && st.y + st.h < subCutY) continue;
            if (st.state === "gone" || st.x + st.w < viewMinX || st.x > viewMaxX || st.y + st.h < viewMinY || st.y > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = "#12263a";
            ctx.strokeStyle = "#00f2fe";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(st.x + st.w, st.y);
            ctx.lineTo(st.x + st.w / 2, st.y + st.h);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        for (const saw of this.saws) {
            if (hideOverworldInSub && saw.y + saw.r < subCutY) continue;
            if (saw.x + saw.r < viewMinX || saw.x - saw.r > viewMaxX || saw.y + saw.r < viewMinY || saw.y - saw.r > viewMaxY) continue;
            ctx.save();
            ctx.translate(saw.x, saw.y);
            ctx.rotate(saw.angle);
            ctx.fillStyle = "#ff2a85";

            const teeth = 8;
            ctx.beginPath();
            for (let i = 0; i < teeth * 2; i++) {
                const rad = i % 2 === 0 ? saw.r : saw.r * 0.62;
                const a = (i * Math.PI) / teeth;
                const tx = Math.cos(a) * rad;
                const ty = Math.sin(a) * rad;
                if (i === 0) ctx.moveTo(tx, ty);
                else ctx.lineTo(tx, ty);
            }
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#121528";
            ctx.beginPath();
            ctx.arc(0, 0, saw.r * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        for (const cp of this.checkpoints) {
            if (hideOverworldInSub && cp.y + cp.h < subCutY) continue;
            if (cp.x + cp.w < viewMinX || cp.x > viewMaxX || cp.y + cp.h < viewMinY || cp.y - 16 > viewMaxY) continue;
            ctx.save();
            const isRevealedFake = cp.activated && cp.isTrollFakeCheckpoint;
            const color = isRevealedFake ? "#ff2a85" : (cp.activated ? "#06d6a0" : "#93a1c8");
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cp.x + 8, cp.y + cp.h);
            ctx.lineTo(cp.x + 8, cp.y + 8);
            ctx.stroke();

            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(cp.x + 8, cp.y + 8);
            ctx.lineTo(cp.x + 36, cp.y + 18);
            ctx.lineTo(cp.x + 8, cp.y + 28);
            ctx.closePath();
            ctx.fill();
            if (isRevealedFake) {
                ctx.fillStyle = "#ffd166";
                ctx.font = "bold 12px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText("🤡", cp.x + 20, cp.y - 2);
            }
            ctx.restore();
        }

        // 🙃 Draw Revealed Surprise Troll Spring Traps
        if (this.trollSpringTraps) {
            for (const sp of this.trollSpringTraps) {
                if (hideOverworldInSub && sp.y + sp.h < subCutY) continue;
                if (!sp.revealed || sp.x + sp.w < viewMinX || sp.x > viewMaxX || sp.y + sp.h < viewMinY || sp.y - 24 > viewMaxY) continue;
                ctx.save();
                const lift = sp.anim > 0 ? Math.sin((sp.anim / 24) * Math.PI) * 14 : 0;
                ctx.fillStyle = "#ff2a85";
                ctx.strokeStyle = "#ffd166";
                ctx.lineWidth = 2.2;
                if (fastTiles) {
                    ctx.fillRect(sp.x, sp.y - lift, sp.w, sp.h);
                    ctx.strokeRect(sp.x, sp.y - lift, sp.w, sp.h);
                } else {
                    ctx.beginPath();
                    ctx.roundRect(sp.x, sp.y - lift, sp.w, sp.h, 5);
                    ctx.fill();
                    ctx.stroke();
                }
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 10px sans-serif";
                ctx.textAlign = "center";
                const sprLbl = typeof window.translateMarinextGameText === "function"
                    ? window.translateMarinextGameText("🙃 TROL YAY", this.lang)
                    : "🙃 TROL YAY";
                ctx.fillText(sprLbl, sp.x + sp.w / 2, sp.y - lift - 4);
                ctx.restore();
            }
        }

        for (const tp of this.teleporters) {
            [
                { x: tp.x1, y: tp.y1 },
                { x: tp.x2, y: tp.y2 }
            ].forEach((node) => {
                if (hideOverworldInSub && node.y + 60 < subCutY) return;
                if (node.x + 50 < viewMinX || node.x - 20 > viewMaxX || node.y + 60 < viewMinY || node.y - 20 > viewMaxY) return;
                ctx.save();
                ctx.strokeStyle = tp.color;
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.ellipse(node.x + 22, node.y + 28, 18, 28, 0, 0, Math.PI * 2);
                ctx.stroke();

                ctx.fillStyle = "rgba(0, 242, 254, 0.2)";
                ctx.beginPath();
                ctx.ellipse(node.x + 22, node.y + 28, 11, 20, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
        }

        if (fastTiles) {
            ctx.lineWidth = 3;
            ctx.font = "bold 22px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            for (const mb of this.mysteryBlocks) {
                if (hideOverworldInSub && mb.y + mb.h < subCutY) continue;
                if (mb.x + mb.w < viewMinX || mb.x > viewMaxX || mb.y + mb.h < viewMinY || mb.y > viewMaxY) continue;
                const isHitUranium = mb.hit && mb.content === "troll_uranium";
                const color = isHitUranium ? "#70e000" : (mb.hit ? "#3b4266" : "#ffd166");
                ctx.fillStyle = isHitUranium ? "#12260d" : (mb.hit ? "#16192b" : "#291e3a");
                ctx.strokeStyle = color;
                ctx.fillRect(mb.x + 2, mb.y + 2, mb.w - 4, mb.h - 4);
                ctx.strokeRect(mb.x + 2, mb.y + 2, mb.w - 4, mb.h - 4);
                ctx.fillStyle = color;
                ctx.fillText(isHitUranium ? "☢" : (mb.hit ? "•" : "?"), mb.x + mb.w / 2, mb.y + mb.h / 2 + 1);
            }
        } else {
            for (const mb of this.mysteryBlocks) {
                if (hideOverworldInSub && mb.y + mb.h < subCutY) continue;
                if (mb.x + mb.w < viewMinX || mb.x > viewMaxX || mb.y + mb.h < viewMinY || mb.y > viewMaxY) continue;
                ctx.save();
                const isHitUranium = mb.hit && mb.content === "troll_uranium";
                const color = isHitUranium ? "#70e000" : (mb.hit ? "#3b4266" : "#ffd166");
                ctx.fillStyle = isHitUranium ? "#12260d" : (mb.hit ? "#16192b" : "#291e3a");
                ctx.strokeStyle = color;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(mb.x + 2, mb.y + 2, mb.w - 4, mb.h - 4, 8);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = color;
                ctx.font = "bold 22px sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(isHitUranium ? "☢" : (mb.hit ? "•" : "?"), mb.x + mb.w / 2, mb.y + mb.h / 2 + 1);
                ctx.restore();
            }
        }

        // Draw Coins & Faceted Ancient Emeralds (❖) — vertical culled & shadow-free on lite/balanced
        ctx.save();
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (const c of this.coins) {
            if (hideOverworldInSub && c.y + 24 < subCutY) continue;
            if (c.collected || c.x + 20 < viewMinX || c.x - 20 > viewMaxX || c.y + 24 < viewMinY || c.y - 24 > viewMaxY) continue;
            const bobY = c.y + Math.sin(c.anim) * 4;
            if (c.type === "emerald") {
                ctx.fillStyle = "#06d6a0";
                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 1.5;
                if (allowShadowBlur) {
                    ctx.shadowColor = "#06d6a0";
                    ctx.shadowBlur = 12;
                }
                ctx.beginPath();
                ctx.moveTo(c.x, bobY - 16);
                ctx.lineTo(c.x + 13, bobY);
                ctx.lineTo(c.x, bobY + 16);
                ctx.lineTo(c.x - 13, bobY);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Inner facet shine
                if (allowShadowBlur) ctx.shadowBlur = 0;
                ctx.fillStyle = "#b8f2e6";
                ctx.beginPath();
                ctx.moveTo(c.x, bobY - 8);
                ctx.lineTo(c.x + 6, bobY);
                ctx.lineTo(c.x, bobY + 8);
                ctx.lineTo(c.x - 6, bobY);
                ctx.closePath();
                ctx.fill();
            } else if (c.type === "sub_star") {
                // ★ Glowing Golden Underground Mission Star (Alt Platform Görev Yıldızı)
                if (allowShadowBlur) {
                    ctx.shadowColor = "#ffd166";
                    ctx.shadowBlur = 14;
                }
                ctx.fillStyle = "#ffd166";
                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                for (let i = 0; i < 10; i++) {
                    const rad = i % 2 === 0 ? 14 : 6.2;
                    const a = (i * Math.PI) / 5 - Math.PI / 2 + Math.sin(c.anim * 0.7) * 0.12;
                    const sx = c.x + Math.cos(a) * rad;
                    const sy = bobY + Math.sin(a) * rad;
                    if (i === 0) ctx.moveTo(sx, sy);
                    else ctx.lineTo(sx, sy);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else if (c.type === "gold_coin") {
                // Realistic 3D Spinning Golden Coin (cached offscreen sprites with crisp ★)
                const spinW = Math.max(3.5, Math.abs(Math.cos(c.anim * 1.15)) * 11);
                const sprites = this.getGoldCoinSprites(allowShadowBlur);
                const bmp = sprites ? (spinW > 5.5 ? sprites.front : sprites.edge) : null;
                if (bmp && sprites) {
                    const drawW = sprites.size * (spinW / 11);
                    const drawH = sprites.size;
                    ctx.drawImage(bmp, c.x - drawW / 2, bobY - drawH / 2, drawW, drawH);
                } else {
                    if (allowShadowBlur) {
                        ctx.shadowColor = "#ffd166";
                        ctx.shadowBlur = 10;
                    }
                    ctx.fillStyle = "#f59e0b";
                    ctx.strokeStyle = "#fff3b0";
                    ctx.lineWidth = 1.6;
                    ctx.beginPath();
                    ctx.ellipse(c.x, bobY, spinW, 11, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    if (allowShadowBlur) ctx.shadowBlur = 0;
                    ctx.fillStyle = "#ffd166";
                    ctx.beginPath();
                    ctx.ellipse(c.x, bobY, Math.max(1.5, spinW * 0.72), 7.8, 0, 0, Math.PI * 2);
                    ctx.fill();

                    if (spinW > 5.5) {
                        ctx.fillStyle = "#9a5b00";
                        ctx.fillText("★", c.x, bobY + 0.5);
                    }
                }
            } else {
                // Faceted Cyan Blue Crystal (◆) matching HUD & Shop
                ctx.fillStyle = "#00f2fe";
                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 1.4;
                if (allowShadowBlur) {
                    ctx.shadowColor = "#00f2fe";
                    ctx.shadowBlur = 10;
                }
                ctx.beginPath();
                ctx.moveTo(c.x, bobY - 11);
                ctx.lineTo(c.x + 8.5, bobY);
                ctx.lineTo(c.x, bobY + 11);
                ctx.lineTo(c.x - 8.5, bobY);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Inner crystal facet shine
                if (allowShadowBlur) ctx.shadowBlur = 0;
                ctx.fillStyle = "#d0f8ff";
                ctx.beginPath();
                ctx.moveTo(c.x, bobY - 5.5);
                ctx.lineTo(c.x + 4.2, bobY);
                ctx.lineTo(c.x, bobY + 5.5);
                ctx.lineTo(c.x - 4.2, bobY);
                ctx.closePath();
                ctx.fill();
            }
        }
        ctx.restore();

        const portalUnlocked = !this.portal.lockedUntilBossDead || (this.boss && this.boss.dead);
        if (!hideOverworldInSub && portalUnlocked && this.portal.x + 80 >= viewMinX && this.portal.x - 20 <= viewMaxX && this.portal.y + 90 >= viewMinY && this.portal.y - 80 <= viewMaxY) {
            ctx.save();
            const px = this.portal.x + 28;
            const py = this.portal.y + 43;
            const quotaState = this.getPortalQuotaStatus();
            if (quotaState.enabled && !quotaState.unlocked) {
                const summary = this.getPortalMissingSummary();
                ctx.strokeStyle = "rgba(245, 158, 11, 0.72)";
                if (allowShadowBlur) {
                    ctx.shadowColor = "rgba(245, 158, 11, 0.45)";
                    ctx.shadowBlur = 10;
                }
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.ellipse(px, py, 24, 40, 0, 0, Math.PI * 2);
                ctx.stroke();

                ctx.fillStyle = "rgba(30, 20, 12, 0.65)";
                ctx.beginPath();
                ctx.ellipse(px, py, 19, 35, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = "rgba(255, 209, 102, 0.45)";
                ctx.lineWidth = 2;
                for (let by = py - 20; by <= py + 20; by += 13) {
                    ctx.beginPath();
                    ctx.moveTo(px - 15, by);
                    ctx.lineTo(px + 15, by);
                    ctx.stroke();
                }

                ctx.shadowBlur = 0;
                ctx.font = "bold 20px 'Segoe UI Emoji', sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillStyle = "#fde68a";
                ctx.fillText("🔒", px, py);

                const tagTxt = summary.shortHud || "🔒";
                ctx.font = "bold 10.5px 'Segoe UI', sans-serif";
                const tagW = Math.max(82, ctx.measureText(tagTxt).width + 14);
                ctx.fillStyle = "rgba(12, 14, 28, 0.92)";
                ctx.strokeStyle = "rgba(245, 158, 11, 0.85)";
                ctx.lineWidth = 1.5;
                if (fastTiles) {
                    ctx.fillRect(px - tagW / 2, py - 68, tagW, 19);
                    ctx.strokeRect(px - tagW / 2, py - 68, tagW, 19);
                } else {
                    ctx.beginPath();
                    ctx.roundRect(px - tagW / 2, py - 68, tagW, 19, 6);
                    ctx.fill();
                    ctx.stroke();
                }
                ctx.fillStyle = "#fde68a";
                ctx.fillText(tagTxt, px, py - 58.5);
            } else {
                const isDodgingTrollPortal = this.isTrollMode && this.portal.trollDodgesRemaining > 0;
                const pStroke = isDodgingTrollPortal ? "#ff2a85" : "#00f2fe";
                ctx.strokeStyle = pStroke;
                if (allowShadowBlur) {
                    ctx.shadowColor = pStroke;
                    ctx.shadowBlur = 18;
                }
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.ellipse(px, py, 24, 40, 0, 0, Math.PI * 2);
                ctx.stroke();

                if (allowShadowBlur) ctx.shadowBlur = 0;
                ctx.fillStyle = isDodgingTrollPortal ? "rgba(255, 42, 133, 0.45)" : "rgba(181, 55, 242, 0.45)";
                ctx.beginPath();
                ctx.ellipse(px, py, 18, 34, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        for (const p of this.powerUps) {
            if (hideOverworldInSub && p.y + p.h < subCutY) continue;
            if (p.x + p.w >= viewMinX && p.x <= viewMaxX && p.y + p.h >= viewMinY && p.y <= viewMaxY) p.draw(ctx);
        }
        for (const en of this.enemies) {
            if (hideOverworldInSub && en.y + en.h < subCutY) continue;
            if (en.x + en.w >= viewMinX && en.x <= viewMaxX && en.y + en.h >= viewMinY && en.y <= viewMaxY) en.draw(ctx);
        }
        if (!hideOverworldInSub && this.boss) this.boss.draw(ctx);
        for (const fb of this.fireballs) fb.draw(ctx);

        // Draw Raining Uranium Nuclear Warhead Bombs (☢️ U-235)
        for (const ub of this.uraniumBombs) {
            this.drawUraniumBomb(ctx, ub);
        }

        // Draw Radioactive Nuclear Mushroom Cloud Explosions
        for (const ex of this.uraniumExplosions) {
            this.drawUraniumExplosion(ctx, ex);
        }

        if (this.player) {
            const origX = this.player.x;
            const origY = this.player.y;
            if (this.player.prevX !== undefined && this.player.prevY !== undefined) {
                this.player.x = this.player.prevX + (origX - this.player.prevX) * alpha;
                this.player.y = this.player.prevY + (origY - this.player.prevY) * alpha;
            }
            this.player.draw(ctx);
            this.player.x = origX;
            this.player.y = origY;
        }
        this.drawSubChamberElevatorFrontOverlay(ctx, viewMinX, viewMaxX, alpha, viewMinY, viewMaxY);
        this.drawAct2AfterPlayer(ctx, renderCamX, renderCamY, viewMinX, viewMaxX);
        if (this.particles.length > 0) {
            ctx.save();
            try {
                for (const pt of this.particles) {
                    if (pt.x >= viewMinX && pt.x <= viewMaxX && pt.y >= viewMinY - 40 && pt.y <= viewMaxY + 40) pt.draw(ctx);
                }
            } finally {
                ctx.restore();
            }
        }
        if (this.floatingTexts.length > 0) {
            ctx.save();
            try {
                for (const ft of this.floatingTexts) ft.draw(ctx);
            } finally {
                ctx.restore();
            }
        }
        this.drawPortalQuotaBalloon(ctx);
        this.drawLevel1TutorialBalloon(ctx, viewMinX, viewMaxX);

        ctx.restore();
    }

    updateAct2Mechanics() {
        if (!this.player) return false;
        const ts = (this.timeSlowTimer > 0) ? 0.45 : 1.0;
        const pcx = this.player.x + this.player.w / 2;
        const pcy = this.player.y + this.player.h / 2;

        if (this.chaseWall && (!this.boss || !this.boss.dead)) {
            this.chaseWall.x += (this.chaseWall.speed || 2.1) * ts;
            if (this.player.x < this.chaseWall.x + 14) {
                this.handlePlayerDeath("chase_wall");
                return true;
            }
        }
        if (this.risingHazard && (!this.boss || !this.boss.dead)) {
            this.risingHazard.y = Math.max(this.risingHazard.minY || 260, this.risingHazard.y - (this.risingHazard.speed || 0.25) * ts);
            if (this.player.y + this.player.h > this.risingHazard.y + 10) {
                this.handlePlayerDeath("rising_hazard");
                return true;
            }
        }
        if (Array.isArray(this.bubbleStations)) {
            for (const bs of this.bubbleStations) {
                if (bs.cooldown > 0) bs.cooldown--;
                if (bs.cooldown <= 0 && Math.hypot(pcx - bs.x, pcy - bs.y) < (bs.r || 22) + 22) {
                    bs.cooldown = 75;
                    this.player.jumpsLeft = this.player.inUnderwater ? (this.player.maxJumps + 1) : this.player.maxJumps;
                    this.player.vy = Math.min(this.player.vy, -8.5);
                    window.sfx.coin();
                    this.spawnParticles(bs.x, bs.y, 14, "#00f2fe", 4);
                    this.floatingTexts.push(new window.FloatingText(bs.x, bs.y - 16, "🫧 HAVA KABARCIĞI!", "#00f2fe"));
                }
            }
        }
        if (Array.isArray(this.sporeClouds)) {
            const effTick = Math.floor(this.worldEffectTick || this.levelTick || 0);
            for (const sc of this.sporeClouds) {
                const cyc = (effTick + (sc.phase || 0)) % (sc.period || 210);
                sc.active = cyc < (sc.activeLen || 95);
                if (sc.active && this.player.dashTimer <= 0 && this.player.intersects(sc)) {
                    this.player.takeDamage(this, "spore_cloud");
                }
            }
        }
        if (Array.isArray(this.shieldPads)) {
            for (const sp of this.shieldPads) {
                if (sp.cooldown > 0) sp.cooldown--;
                if (sp.cooldown <= 0 && this.player.intersects(sp)) {
                    sp.cooldown = 180;
                    this.player.hasShield = true;
                    window.sfx.powerUpCollect();
                    this.spawnParticles(sp.x + sp.w / 2, sp.y, 16, "#06d6a0", 4);
                    this.floatingTexts.push(new window.FloatingText(sp.x + sp.w / 2, sp.y - 16, "🛡 ENERJİ KALKANI!", "#06d6a0"));
                }
            }
        }
        if (Array.isArray(this.sealKeys)) {
            for (const sk of this.sealKeys) {
                if (sk.collected) continue;
                if (Math.hypot(pcx - sk.x, pcy - sk.y) < 34) {
                    sk.collected = true;
                    this.collectedSealKeys = (this.collectedSealKeys || 0) + 1;
                    window.sfx.emerald();
                    this.spawnParticles(sk.x, sk.y, 18, "#ffd166", 4.5);
                    const req = (this.portal && this.portal.requiredKeys) || this.sealKeys.length || 3;
                    const qKeyNow = this.getPortalQuotaStatus();
                    const gotKeysDisplay = (qKeyNow && qKeyNow.enabled && qKeyNow.reqKeys > 0) ? qKeyNow.gotKeys : (this.collectedSealKeys || 0);
                    this.floatingTexts.push(new window.FloatingText(sk.x, sk.y - 14, `🔑 MÜHÜR (${gotKeysDisplay}/${req})`, "#ffd166"));
                    this.checkPortalQuotaUnlockNotify();
                    this.updateHUD();
                }
            }
        }
        if (Array.isArray(this.relicChests)) {
            for (const rc of this.relicChests) {
                if (rc.opened) continue;
                if (Math.hypot(pcx - rc.x, pcy - rc.y) < 42) {
                    rc.opened = true;
                    if (!this.act2RelicsOpened) this.act2RelicsOpened = {};
                    this.act2RelicsOpened[rc.chestId] = true;
                    if (rc.cosmeticId && Array.isArray(this.ownedItems) && !this.ownedItems.includes(rc.cosmeticId)) {
                        this.ownedItems.push(rc.cosmeticId);
                    }
                    this.addGoldCoins(250, true);
                    this.addEmeralds(40, true);
                    this.score += 1500;
                    if (window.sfx && typeof window.sfx.chestOpen === "function") window.sfx.chestOpen();
                    else window.sfx.victory();
                    this.spawnParticles(rc.x, rc.y, 28, "#ffd166", 5.5);
                    const relicRawMsg = `💎 YADİGAR SANDIĞI: ${rc.rewardName || "+250 ✪ +40 ❖"}`;
                    const relicMsg = window.translateMarinextGameText ? window.translateMarinextGameText(relicRawMsg, this.lang) : relicRawMsg;
                    this.floatingTexts.push(new window.FloatingText(rc.x, rc.y - 24, relicMsg, "#ffd166"));
                    this.unlockAchievement("ach_relic_hunter");
                    if (window.MarinextAnalytics) {
                        window.MarinextAnalytics.logEvent("relic_chest_opened", {
                            chest_id: rc.chestId || "",
                            cosmetic_id: rc.cosmeticId || ""
                        });
                    }
                    this.checkPortalQuotaUnlockNotify();
                    this.updateHUD();
                    this.saveProgress(true);
                }
            }
        }
        if (this.isAbilityUnlocked("companionDrone")) {
            if ((this.droneTargetTimer || 0) > 0) this.droneTargetTimer--;
            if (this.droneZapPos && this.droneZapPos.life > 0) this.droneZapPos.life--;
            else this.droneZapPos = null;
            const droneX = pcx - this.player.facing * 32;
            const droneY = this.player.y - 14 + Math.sin(this.levelTick * 0.1) * 6;
            if ((this.droneTargetTimer || 0) <= 0 && Array.isArray(this.enemies)) {
                let nearest = null;
                let bestD = 235;
                for (const en of this.enemies) {
                    if (en.dead) continue;
                    const d = Math.hypot((en.x + en.w / 2) - droneX, (en.y + en.h / 2) - droneY);
                    if (d < bestD) {
                        bestD = d;
                        nearest = en;
                    }
                }
                if (nearest) {
                    this.droneTargetTimer = 78;
                    this.droneZapPos = {
                        x1: droneX, y1: droneY,
                        x2: nearest.x + nearest.w / 2, y2: nearest.y + nearest.h / 2,
                        life: 10
                    };
                    if (window.sfx && typeof window.sfx.droneZap === "function") window.sfx.droneZap();
                    this.damageEnemy(nearest, 1, droneX, false);
                }
            }
            if (this.levelTick % 45 === 0 && Array.isArray(this.relicChests)) {
                const hiddenChest = this.relicChests.find((rc) => !rc.opened && Math.hypot(rc.x - pcx, rc.y - pcy) < 650);
                if (hiddenChest) {
                    const ang = Math.atan2(hiddenChest.y - droneY, hiddenChest.x - droneX);
                    this.spawnParticles(droneX + Math.cos(ang) * 24, droneY + Math.sin(ang) * 24, 3, "#ffd166", 2.2);
                }
            }
        }
        return false;
    }

    drawAct2BeforePlayer(ctx, viewMinX, viewMaxX, viewMinY = -99999, viewMaxY = 99999) {
        const tNow = performance.now() * 0.005;
        const fastTiles = Boolean(this.perfConfig && this.perfConfig.fastTiles);
        const allowShadowBlur = Boolean(this.perfConfig && this.perfConfig.allowShadowBlur);
        for (const rz of (this.reverseGravityZones || [])) {
            if (rz.x + rz.w < viewMinX || rz.x > viewMaxX || rz.y + rz.h < viewMinY || rz.y > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = "rgba(168, 85, 247, 0.14)";
            ctx.strokeStyle = "rgba(216, 180, 254, 0.55)";
            ctx.lineWidth = 2;
            ctx.fillRect(rz.x, rz.y, rz.w, rz.h);
            ctx.strokeRect(rz.x, rz.y, rz.w, rz.h);
            ctx.fillStyle = "rgba(233, 213, 255, 0.72)";
            ctx.font = "bold 12px sans-serif";
            ctx.textAlign = "center";
            const revGravTxt = typeof window.translateMarinextGameText === "function"
                ? window.translateMarinextGameText("🙃 TERS YERÇEKİMİ ▲▲", this.lang)
                : "🙃 TERS YERÇEKİMİ ▲▲";
            ctx.fillText(revGravTxt, rz.x + rz.w / 2, rz.y + 22);
            ctx.restore();
        }
        for (const pb of (this.phaseBlocks || [])) {
            if (pb.x + pb.w < viewMinX || pb.x > viewMaxX || pb.y + pb.h < viewMinY || pb.y > viewMaxY) continue;
            const active = pb.phaseGroup === (this.phaseBlockState || 0);
            const col = pb.phaseGroup === 0 ? "#00f2fe" : "#ff2a85";
            ctx.save();
            ctx.globalAlpha = active ? 0.95 : 0.22;
            ctx.fillStyle = active ? (pb.phaseGroup === 0 ? "#083344" : "#3b0724") : "transparent";
            ctx.strokeStyle = col;
            ctx.lineWidth = active ? 2.5 : 1.5;
            if (fastTiles) {
                if (active) ctx.fillRect(pb.x, pb.y, pb.w, pb.h);
                ctx.strokeRect(pb.x, pb.y, pb.w, pb.h);
            } else {
                ctx.beginPath();
                ctx.roundRect(pb.x, pb.y, pb.w, pb.h, 6);
                if (active) ctx.fill();
                ctx.stroke();
            }
            ctx.restore();
        }
        for (const cb of (this.crackedBlocks || [])) {
            if (cb.broken || cb.x + cb.w < viewMinX || cb.x > viewMaxX || cb.y + cb.h < viewMinY || cb.y > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = "#3b2314";
            ctx.strokeStyle = "#ffd166";
            ctx.lineWidth = 2.2;
            if (fastTiles) {
                ctx.fillRect(cb.x, cb.y, cb.w, cb.h);
                ctx.strokeRect(cb.x, cb.y, cb.w, cb.h);
            } else {
                ctx.beginPath();
                ctx.roundRect(cb.x, cb.y, cb.w, cb.h, 5);
                ctx.fill();
                ctx.stroke();
            }
            ctx.strokeStyle = "#f97316";
            ctx.beginPath();
            ctx.moveTo(cb.x + 12, cb.y + 4);
            ctx.lineTo(cb.x + cb.w * 0.45, cb.y + cb.h * 0.6);
            ctx.lineTo(cb.x + cb.w - 14, cb.y + cb.h - 4);
            ctx.stroke();
            ctx.fillStyle = "#ffd166";
            ctx.font = "bold 13px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("💥", cb.x + cb.w / 2, cb.y + cb.h * 0.65);
            ctx.restore();
        }
        for (const bs of (this.bubbleStations || [])) {
            if (bs.x + 40 < viewMinX || bs.x - 40 > viewMaxX || bs.y + 40 < viewMinY || bs.y - 40 > viewMaxY) continue;
            ctx.save();
            ctx.strokeStyle = "#00f2fe";
            ctx.fillStyle = "rgba(0, 242, 254, 0.22)";
            ctx.lineWidth = 2;
            const pulse = Math.sin(tNow * 1.4) * 3;
            ctx.beginPath();
            ctx.arc(bs.x, bs.y + Math.sin(tNow) * 4, (bs.r || 22) + pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.font = "16px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("🫧", bs.x, bs.y + 6);
            ctx.restore();
        }
        for (const sc of (this.sporeClouds || [])) {
            if (sc.x + sc.w < viewMinX || sc.x > viewMaxX || sc.y + sc.h < viewMinY || sc.y > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = sc.active ? "rgba(56, 176, 0, 0.34)" : "rgba(199, 125, 255, 0.12)";
            ctx.strokeStyle = sc.active ? "#80ed99" : "rgba(199, 125, 255, 0.35)";
            ctx.lineWidth = 2;
            ctx.fillRect(sc.x, sc.y, sc.w, sc.h);
            ctx.strokeRect(sc.x, sc.y, sc.w, sc.h);
            ctx.font = "bold 13px sans-serif";
            ctx.textAlign = "center";
            ctx.fillStyle = sc.active ? "#d8f3dc" : "#e9d5ff";
            const sporeTxt = sc.active
                ? (typeof window.translateMarinextGameText === "function" ? window.translateMarinextGameText("🍄 ZEHİRLİ SPOR!", this.lang) : "🍄 ZEHİRLİ SPOR!")
                : "🍄 ...";
            ctx.fillText(sporeTxt, sc.x + sc.w / 2, sc.y + 20);
            ctx.restore();
        }
        for (const sp of (this.shieldPads || [])) {
            if (sp.x + sp.w < viewMinX || sp.x > viewMaxX || sp.y + sp.h < viewMinY || sp.y > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = sp.cooldown > 0 ? "#1e293b" : "#06d6a0";
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2;
            ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
            ctx.strokeRect(sp.x, sp.y, sp.w, sp.h);
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 12px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("🛡", sp.x + sp.w / 2, sp.y - 6);
            ctx.restore();
        }
        for (const sk of (this.sealKeys || [])) {
            if (sk.collected || sk.x + 30 < viewMinX || sk.x - 30 > viewMaxX || sk.y + 30 < viewMinY || sk.y - 30 > viewMaxY) continue;
            ctx.save();
            const by = sk.y + Math.sin(tNow * 1.6) * 5;
            if (allowShadowBlur) {
                ctx.shadowColor = "#ffd166";
                ctx.shadowBlur = 12;
            }
            ctx.font = "22px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("🔑", sk.x, by + 6);
            ctx.restore();
        }
        for (const rc of (this.relicChests || [])) {
            if (rc.x + 50 < viewMinX || rc.x - 50 > viewMaxX || rc.y + 40 < viewMinY || rc.y - 40 > viewMaxY) continue;
            ctx.save();
            ctx.fillStyle = rc.opened ? "#334155" : "#92400e";
            ctx.strokeStyle = rc.opened ? "#94a3b8" : "#ffd166";
            ctx.lineWidth = 2.5;
            if (fastTiles) {
                ctx.fillRect(rc.x - 20, rc.y - 16, 40, 28);
                ctx.strokeRect(rc.x - 20, rc.y - 16, 40, 28);
            } else {
                ctx.beginPath();
                ctx.roundRect(rc.x - 20, rc.y - 16, 40, 28, 5);
                ctx.fill();
                ctx.stroke();
            }
            ctx.font = "16px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(rc.opened ? "✓" : "💎", rc.x, rc.y + 3);
            ctx.restore();
        }
    }

    drawAct2AfterPlayer(ctx, renderCamX, renderCamY, viewMinX, viewMaxX) {
        if (this.player && this.isAbilityUnlocked("companionDrone")) {
            const pcx = this.player.x + this.player.w / 2;
            const droneX = pcx - this.player.facing * 32;
            const droneY = this.player.y - 14 + Math.sin(this.levelTick * 0.1) * 6;
            ctx.save();
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#00f2fe";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(droneX, droneY, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#ffd166";
            ctx.beginPath();
            ctx.arc(droneX + this.player.facing * 4, droneY, 3.5, 0, Math.PI * 2);
            ctx.fill();
            if (this.droneZapPos && this.droneZapPos.life > 0) {
                ctx.strokeStyle = "#00f2fe";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(this.droneZapPos.x1, this.droneZapPos.y1);
                ctx.lineTo(this.droneZapPos.x2, this.droneZapPos.y2);
                ctx.stroke();
            }
            ctx.restore();
        }
        if (this.chaseWall && (!this.boss || !this.boss.dead)) {
            ctx.save();
            const cw = this.chaseWall;
            const wGrad = ctx.createLinearGradient(cw.x - 180, 0, cw.x + 24, 0);
            wGrad.addColorStop(0, "rgba(255, 0, 85, 0.85)");
            wGrad.addColorStop(0.85, "rgba(255, 42, 133, 0.55)");
            wGrad.addColorStop(1, "rgba(255, 209, 102, 0.95)");
            ctx.fillStyle = wGrad;
            ctx.fillRect(cw.x - 420, -200, 440, 1100);
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cw.x + 18, -200);
            ctx.lineTo(cw.x + 18, 900);
            ctx.stroke();
            ctx.restore();
        }
        const drawViewW = this.viewW || 1280;
        const drawViewH = this.viewH || 720;
        if (this.risingHazard && (!this.boss || !this.boss.dead)) {
            ctx.save();
            const rh = this.risingHazard;
            const col = rh.type === "acid" ? "rgba(56, 176, 0, 0.65)" : (rh.type === "electric" ? "rgba(0, 242, 254, 0.62)" : "rgba(255, 84, 0, 0.68)");
            ctx.fillStyle = col;
            ctx.fillRect(renderCamX - 100, rh.y, drawViewW + 200, 900);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(renderCamX - 100, rh.y, drawViewW + 200, 4);
            ctx.restore();
        }
        if (this.levelInfo && this.levelInfo.darkMode && this.player) {
            ctx.save();
            const lx = this.player.x + this.player.w / 2;
            const ly = this.player.y + this.player.h / 2;
            const darkGrad = ctx.createRadialGradient(lx, ly, 95, lx, ly, 310);
            darkGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
            darkGrad.addColorStop(0.55, "rgba(3, 5, 16, 0.62)");
            darkGrad.addColorStop(1, "rgba(2, 4, 14, 0.95)");
            ctx.fillStyle = darkGrad;
            ctx.fillRect(renderCamX - 100, renderCamY - 200, drawViewW + 200, drawViewH + 400);
            ctx.restore();
        }
        if ((this.timeSlowTimer || 0) > 0) {
            ctx.save();
            ctx.strokeStyle = "rgba(0, 242, 254, 0.5)";
            ctx.lineWidth = 10;
            ctx.strokeRect(renderCamX + 4, renderCamY + 4, drawViewW - 8, drawViewH - 8);
            ctx.restore();
        }
    }

    drawPortalQuotaBalloon(ctx) {
        if (!this.player || !this.portal || this.state !== "playing" || this.inSubChamber) return;
        const bossUnlocked = !this.portal.lockedUntilBossDead || (this.boss && this.boss.dead);
        if (!bossUnlocked) return;
        const quotaState = this.getPortalQuotaStatus();
        if (!quotaState.enabled || quotaState.unlocked) return;

        const dist = Math.hypot(
            (this.player.x + this.player.w / 2) - (this.portal.x + 28),
            (this.player.y + this.player.h / 2) - (this.portal.y + 43)
        );
        const recentlyTouched = (this.levelTick - (this.portalLockedBounceTick || -999)) < 120;
        if (dist > 210 && !recentlyTouched) return;

        const summary = this.getPortalMissingSummary();
        this.drawPlayerSpeechBalloon(ctx, summary.badgeLocked, summary.text, "#ffd166");
    }

    drawPlayerSpeechBalloon(ctx, badgeText, text, accentColor = "#00f2fe") {
        if (!this.player || !text) return;
        ctx.save();
        const now = Date.now();
        const bounceY = Math.sin(now * 0.005) * 3;
        const bubbleX = this.player.x + 16;
        const bubbleY = this.player.y - 74 + bounceY;
        const maxBubbleW = Math.max(280, (this.canvas ? (this.viewW || 1280) : 640) - 24);
        const maxLineW = maxBubbleW - 40;

        ctx.font = "bold 14.5px 'Segoe UI', system-ui, sans-serif";
        const badgeW = ctx.measureText(badgeText).width + 20;

        const wrapSpeechText = (str, limitW) => {
            const words = String(str || "").trim().split(/\s+/).filter(Boolean);
            if (words.length <= 1) {
                if (ctx.measureText(str).width <= limitW) return [str];
                const mid = Math.ceil(str.length / 2);
                return [str.slice(0, mid), str.slice(mid)];
            }
            const midTarget = str.length / 2;
            let bestSplit = -1;
            let bestScore = Infinity;
            for (let i = 1; i < words.length; i++) {
                const l1 = words.slice(0, i).join(" ");
                const l2 = words.slice(i).join(" ");
                const w1 = ctx.measureText(l1).width;
                const w2 = ctx.measureText(l2).width;
                if (w1 <= limitW && w2 <= limitW) {
                    const score = Math.abs(l1.length - midTarget) + Math.abs(w1 - w2) * 0.25;
                    if (score < bestScore) {
                        bestScore = score;
                        bestSplit = i;
                    }
                }
            }
            if (bestSplit > 0) {
                return [words.slice(0, bestSplit).join(" "), words.slice(bestSplit).join(" ")];
            }
            const splitAt = Math.max(1, Math.ceil(words.length / 2));
            return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
        };

        let fontPx = 19;
        ctx.font = `bold ${fontPx}px 'Segoe UI', system-ui, sans-serif`;
        let lines = [text];
        let maxLineWidth = ctx.measureText(text).width;
        if (maxLineWidth > maxLineW) {
            fontPx = 18;
            ctx.font = `bold ${fontPx}px 'Segoe UI', system-ui, sans-serif`;
            lines = wrapSpeechText(text, maxLineW);
            maxLineWidth = Math.max(...lines.map((ln) => ctx.measureText(ln).width));
            if (maxLineWidth > maxLineW) {
                fontPx = 16.5;
                ctx.font = `bold ${fontPx}px 'Segoe UI', system-ui, sans-serif`;
                lines = wrapSpeechText(text, maxLineW);
                maxLineWidth = Math.max(...lines.map((ln) => ctx.measureText(ln).width));
            }
        }

        const boxW = Math.min(maxBubbleW, Math.max(badgeW + 36, maxLineWidth + 40));
        const boxH = lines.length > 1 ? 88 : 69;

        let boxX = bubbleX - boxW / 2;
        let boxY = bubbleY - boxH;

        const isNearTop = (boxY - (this.camera ? this.camera.y : 0)) < 16;
        if (isNearTop) {
            boxY = this.player.y + 62 + bounceY;
        }

        const camMinX = this.camera ? (this.camera.x + 10) : 10;
        const camMaxX = this.camera ? (this.camera.x + (this.viewW || 1280) - boxW - 10) : 500;
        boxX = Math.max(camMinX, Math.min(boxX, camMaxX));
        const tailX = Math.max(boxX + 20, Math.min(bubbleX, boxX + boxW - 20));

        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 18;
        ctx.fillStyle = "rgba(4, 10, 24, 0.94)";
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2.6;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 15);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        if (isNearTop) {
            ctx.moveTo(tailX - 11, boxY + 0.5);
            ctx.lineTo(tailX, boxY - 12);
            ctx.lineTo(tailX + 11, boxY + 0.5);
        } else {
            ctx.moveTo(tailX - 11, boxY + boxH - 0.5);
            ctx.lineTo(tailX, boxY + boxH + 12);
            ctx.lineTo(tailX + 11, boxY + boxH - 0.5);
        }
        ctx.fillStyle = "rgba(4, 10, 24, 0.94)";
        ctx.fill();
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255, 209, 102, 0.22)";
        ctx.strokeStyle = "rgba(255, 209, 102, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(boxX + 14, boxY + 9, badgeW, 22, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffd166";
        ctx.font = "bold 14.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(badgeText, boxX + 14 + badgeW / 2, boxY + 20);

        ctx.fillStyle = "#f0fdff";
        ctx.font = `bold ${fontPx}px 'Segoe UI', system-ui, sans-serif`;
        if (lines.length > 1) {
            ctx.fillText(lines[0], boxX + boxW / 2, boxY + 47);
            ctx.fillText(lines[1], boxX + boxW / 2, boxY + 70);
        } else {
            ctx.fillText(lines[0], boxX + boxW / 2, boxY + 48);
        }
        ctx.restore();
    }

    drawLevel1TutorialBalloon(ctx, viewMinX, viewMaxX) {
        if (this.guideHidden || this.isTrollMode || this.isAct2Mode || this.selectedLevel !== 0 || !this.player || this.state !== "playing") return;
        if (this.inSubChamber || (this.subChamber && this.subChamber.rideState !== "idle")) return;

        const px = this.player.x;
        let hintKey = null;

        if (px < 360) {
            hintKey = "move";
        } else if (px >= 360 && px < 660) {
            hintKey = "blocks";
        } else if (px >= 660 && px < 1050) {
            hintKey = "enemy";
        } else if (px >= 1050 && px < 1650) {
            if (!this.subChamber || !this.subChamber.completed) {
                hintKey = "elevator";
            }
        } else if (px >= 1650 && px < 2250) {
            hintKey = "jumpPad";
        } else if (px >= 2250 && px < 2750) {
            hintKey = "wallJump";
        } else if (px >= 2750) {
            hintKey = "portal";
        }

        if (!hintKey) return;

        const LEVEL1_BALLOON_GUIDES = {
            tr: {
                badge: "💡 REHBER",
                move: "◀ Sol ve ▶ Sağ butonlarına basarak koş!",
                blocks: "▲ Zıpla ve [?] kutularına alttan vur! Güç kazan!",
                enemy: "Düşman! 🔥 Ateş Topuyla vur veya kafasına zıpla!",
                elevator: "🛗 Asansöre bin! Yeraltı görevlerine in!",
                jumpPad: "⚡ Tramboline bas! 🚩 Bayrak kayıt noktasıdır.",
                wallJump: "🧗‍♂️ Duvara çarptığında tekrar ▲ Zıpla! (Duvardan Sek)",
                portal: "🌀 Harika! Bitiş Portalı'na gir ve bölümü bitir!"
            },
            en: {
                badge: "💡 GUIDE",
                move: "Tap ◀ Left & ▶ Right buttons to run!",
                blocks: "Jump ▲ and hit [?] boxes from below for Power-ups!",
                enemy: "Enemy ahead! Strike with 🔥 Fireball or stomp head!",
                elevator: "Ride 🛗 Elevator down for secret bonus missions!",
                jumpPad: "Step on ⚡ Trampoline! 🚩 Flag is your Checkpoint.",
                wallJump: "🧗‍♂️ Touch wall and tap ▲ Jump again to Wall-Bounce!",
                portal: "🌀 Awesome! Enter the Exit Portal to win Level 1!"
            },
            ko: {
                badge: "💡 가이드",
                move: "◀ 왼쪽 및 ▶ 오른쪽 버튼을 눌러 달리세요!",
                blocks: "▲ 점프하여 [?] 상자를 아래에서 머리로 치세요!",
                enemy: "적 출현! 🔥 파이어볼로 공격하거나 밟으세요!",
                elevator: "🛗 엘리베이터를 타고 비밀 지하 임무로 가세요!",
                jumpPad: "⚡ 트램펄린을 밟으세요! 🚩 깃발은 체크포인트입니다.",
                wallJump: "🧗‍♂️ 벽에 닿았을 때 다시 ▲ 점프하여 벽을 차세요!",
                portal: "🌀 완벽합니다! 출구 포털로 들어가 승리하세요!"
            },
            ja: {
                badge: "💡 ガイド",
                move: "◀ 左・▶ 右ボタンを押して走ろう！",
                blocks: "▲ ジャンプして [?] ボックスを下から叩こう！",
                enemy: "敵だ！🔥 ファイヤーボールで撃つか踏みつけよう！",
                elevator: "🛗 エレベーターに乗って地下の秘密任務へ！",
                jumpPad: "⚡ トランポリンを踏もう！🚩 旗は中間地点です。",
                wallJump: "🧗‍♂️ 壁に触れたら再び ▲ ジャンプで壁キック！",
                portal: "🌀 見事！出口ポータルに入ってステージ1クリア！"
            },
            zh: {
                badge: "💡 指南",
                move: "点击 ◀ 左和 ▶ 右按钮进行奔跑！",
                blocks: "▲ 跳跃并从下方撞击 [?] 宝箱获取能量！",
                enemy: "小心敌人！用 🔥 火球消灭它或踩击其头部！",
                elevator: "乘坐 🛗 电梯进入地下秘密任务！",
                jumpPad: "踩上 ⚡ 弹跳垫！🚩 旗帜为存档检查点。",
                wallJump: "🧗‍♂️ 碰墙时再次点击 ▲ 跳跃完成蹬墙跳！",
                portal: "🌀 太棒了！进入终点传送门通关第1关！"
            },
            ru: {
                badge: "💡 СОВЕТ",
                move: "Нажимайте ◀ Влево и ▶ Вправо для бега!",
                blocks: "▲ Прыгайте и бейте снизу по блокам [?]!",
                enemy: "Враг! Бейте 🔥 Огнём или прыгните на голову!",
                elevator: "Садитесь в 🛗 Лифт для тайных подземных миссий!",
                jumpPad: "Наступите на ⚡ Батут! 🚩 Флаг — точка сохранения.",
                wallJump: "🧗‍♂️ Коснитесь стены и нажмите ▲ Прыжок для отскока!",
                portal: "🌀 Отлично! Войдите в Портал для победы!"
            },
            es: {
                badge: "💡 GUÍA",
                move: "¡Pulsa ◀ Izquierda y ▶ Derecha para correr!",
                blocks: "¡Salta ▲ y golpea los bloques [?] desde abajo!",
                enemy: "¡Enemigo! ¡Ataca con 🔥 Bola de fuego o salta encima!",
                elevator: "¡Sube al 🛗 Ascensor para misiones subterráneas!",
                jumpPad: "¡Pisa el ⚡ Trampolín! La 🚩 Bandera es tu Checkpoint.",
                wallJump: "🧗‍♂️ ¡Toca la pared y pulsa ▲ Salto para rebotar!",
                portal: "¡🌀 ¡Genial! ¡Entra al Portal para ganar el Nivel 1!"
            },
            fr: {
                badge: "💡 GUIDE",
                move: "Appuyez sur ◀ Gauche et ▶ Droite pour courir !",
                blocks: "Sautez ▲ et frappez les blocs [?] par en dessous !",
                enemy: "Ennemi ! Frappez avec 🔥 Boule de feu ou écrasez-le !",
                elevator: "Prenez 🛗 l'Ascenseur pour les missions secrètes !",
                jumpPad: "Marchez sur le ⚡ Tremplin ! Le 🚩 drapeau est le Checkpoint.",
                wallJump: "🧗‍♂️ Touchez le mur et sautez ▲ pour rebondir !",
                portal: "🌀 Bravo ! Entrez dans le Portail pour gagner !"
            },
            it: {
                badge: "💡 GUIDA",
                move: "Premi ◀ Sinistra e ▶ Destra per correre!",
                blocks: "Salta ▲ e colpisci i blocchi [?] dal basso!",
                enemy: "Nemico! Colpisci con 🔥 Palla di fuoco o schiaccialo!",
                elevator: "Sali sull'🛗 Ascensore per le missioni segrete!",
                jumpPad: "Salta sul ⚡ Trampolino! La 🚩 bandiera è il Checkpoint.",
                wallJump: "🧗‍♂️ Tocca il muro e premi ▲ Salto per rimbalzare!",
                portal: "🌀 Ottimo! Entra nel Portale per vincere il Livello 1!"
            }
        };

        const LEVEL1_BALLOON_GUIDES_TV = {
            tr: {
                move: "Kumandadan ◀ Sol ve ▶ Sağ ok tuşlarıyla koş!",
                blocks: "▲ Yukarı okla zıpla ve [?] kutularına alttan vur!",
                enemy: "Düşman! OK tuşuyla 🔥 Ateş Topu at veya kafasına zıpla!",
                jumpPad: "⚡ Tramboline bas! 🚩 Bayrak kayıt noktasıdır.",
                wallJump: "🧗‍♂️ Duvara değince tekrar ▲ Yukarı okla duvardan sek!"
            },
            en: {
                move: "Use ◀ Left & ▶ Right D-Pad arrows to run!",
                blocks: "Press ▲ Up to jump & hit [?] boxes from below!",
                enemy: "Enemy ahead! Press OK for 🔥 Fireball or stomp head!",
                jumpPad: "Step on ⚡ Trampoline! 🚩 Flag is your Checkpoint.",
                wallJump: "🧗‍♂️ Touch the wall & press ▲ Up again to Wall-Bounce!"
            },
            ko: {
                move: "리모컨 ◀ 왼쪽 / ▶ 오른쪽 방향키로 달리세요!",
                blocks: "▲ 위쪽 키로 점프해 [?] 상자를 아래에서 치세요!",
                enemy: "적 출현! 확인(OK) 키로 🔥 파이어볼 공격 또는 밟기!",
                wallJump: "🧗‍♂️ 벽에 닿으면 ▲ 위쪽 키를 다시 눌러 벽 점프!"
            },
            ja: {
                move: "リモコンの ◀ 左・▶ 右キーで走ろう！",
                blocks: "▲ 上キーでジャンプして [?] ボックスを叩こう！",
                enemy: "敵だ！決定(OK)キーで 🔥 ファイア攻撃か踏みつけ！",
                wallJump: "🧗‍♂️ 壁に触れたら ▲ 上キーで壁キック！"
            },
            zh: {
                move: "使用遥控器 ◀ 左 / ▶ 右方向键奔跑！",
                blocks: "按 ▲ 上方向键跳跃并从下方撞击 [?] 宝箱！",
                enemy: "前方敌人！按确认(OK)键发射 🔥 火球或踩击头部！",
                wallJump: "🧗‍♂️ 碰墙时再按 ▲ 上键即可蹬墙跳！"
            },
            ru: {
                move: "Нажимайте стрелки ◀ Влево и ▶ Вправо на пульте для бега!",
                blocks: "Прыгните ▲ вверх и ударьте снизу по блоку [?]!",
                enemy: "Враг! Нажмите OK для 🔥 Огненного шара или прыгните сверху!",
                wallJump: "🧗‍♂️ Коснитесь стены и снова нажмите ▲ Вверх для отскока!"
            },
            es: {
                move: "¡Usa las flechas ◀ Izquierda y ▶ Derecha para correr!",
                blocks: "¡Pulsa ▲ Arriba para saltar y golpear bloques [?]!",
                enemy: "¡Enemigo! ¡Pulsa OK para lanzar 🔥 Bola de fuego o salta encima!",
                wallJump: "🧗‍♂️ ¡Toca la pared y pulsa ▲ Arriba para rebotar!"
            },
            fr: {
                move: "Utilisez les flèches ◀ Gauche et ▶ Droite pour courir !",
                blocks: "Appuyez sur ▲ Haut pour sauter et frapper les blocs [?] !",
                enemy: "Ennemi ! Appuyez sur OK pour 🔥 Boule de feu ou sautez dessus !",
                wallJump: "🧗‍♂️ Touchez le mur et appuyez sur ▲ Haut pour rebondir !"
            },
            it: {
                move: "Usa le frecce ◀ Sinistra e ▶ Destra del telecomando per correre!",
                blocks: "Premi ▲ Su per saltare e colpire i blocchi [?] dal basso!",
                enemy: "Nemico! Premi OK per 🔥 Palla di fuoco o schiaccialo!",
                wallJump: "🧗‍♂️ Tocca il muro e premi ancora ▲ Su per rimbalzare!"
            }
        };

        const baseLangData = LEVEL1_BALLOON_GUIDES[this.lang] || LEVEL1_BALLOON_GUIDES.en;
        const tvOverride = (this.isAndroidTvMode() && (!window.MarinextTV || window.MarinextTV.inputMode === "tv_remote"))
            ? (LEVEL1_BALLOON_GUIDES_TV[this.lang] || LEVEL1_BALLOON_GUIDES_TV.en)
            : null;
        const langData = tvOverride ? { ...baseLangData, ...tvOverride } : baseLangData;
        const text = langData[hintKey];
        if (!text) return;
        if (hintKey === "portal" && !this.getPortalQuotaStatus().unlocked) return;

        this.drawPlayerSpeechBalloon(ctx, langData.badge || "💡 GUIDE", text, "#00f2fe");
    }

    // ============================================================================
    // 👑 GOOGLE PLAY BILLING v7 — VIP PASS SUBSCRIPTIONS & LIFETIME NO-ADS STORE
    // ============================================================================
    finalizePendingVipExpiry() {
        if (!this._pendingVipExpiryFinalize || this.state === "playing") return;
        this._pendingVipExpiryFinalize = false;
        const expModal = document.getElementById("screen-vip-expired");
        this.enforceVipEquipmentAccess({ silent: Boolean(expModal) });
        const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
        const promptKey = this._pendingVipExpiryPromptKey || "expired";
        try {
            localStorage.setItem("marinext_vip_expiry_prompted_pt", promptKey);
        } catch (e) {}
        if (expModal) {
            const setTxt = (id, key, fb) => {
                const el = document.getElementById(id);
                if (el) el.textContent = bt(key) || fb;
            };
            setTxt("vip-expired-title", "vipExpiredModalTitle", "👑 VIP Pass Süreniz Sona Erdi");
            setTxt("vip-expired-desc", "vipExpiredModalDesc", "VIP aboneliğiniz sona erdi; dilerseniz hemen yenileyerek kesintisiz ayrıcalıklara devam edebilirsiniz.");
            setTxt("vip-expired-safe-note", "vipExpiredModalSafeNote", "✅ Tüm kahramanlarınız, ilerlemeniz ve ilk 10 bölüm sonsuza kadar ücretsiz açık kalır!");
            setTxt("btn-vip-expired-renew", "btnVipExpiredRenew", "👑 VIP YENİLE & AYRICALIKLARA DÖN");
            setTxt("btn-vip-expired-later", "btnVipExpiredLater", "Daha Sonra");
            expModal.classList.remove("hidden");
            if (window.MarinextAnalytics) {
                window.MarinextAnalytics.logEvent("vip_expiry_modal_shown", {
                    source: this._vipExpiryWasColdStart ? "cold_start" : "live"
                });
            }
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
        } else {
            this.showQuickToast(
                bt("toastVipExpiredNotice") || "ℹ️ VIP aboneliğinizin süresi doldu. Dilerseniz VIP Mağaza'dan yenileyebilirsiniz.",
                "#fbbf24",
                4200
            );
        }
        this.updateVipEntryButtonsUI();
        if (!this.adMobInitialized && !this.hasVipPass() && !this.isAndroidTvMode()) {
            this.initAdMob();
        }
    }

    initBillingSystem() {
        if (!this.isNativeAndroid()) {
            try {
                const rawLocal = localStorage.getItem("marinext2100_billing_cache_v1");
                if (rawLocal) {
                    const parsed = JSON.parse(rawLocal);
                    if (parsed && typeof parsed === "object") {
                        this.billingEntitlements = { ...this.billingEntitlements, ...parsed };
                    }
                }
            } catch (e) {}
        }

        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getCachedBillingEntitlementsJson === "function") {
            try {
                const nativeCached = JSON.parse(window.MarinextCloudBridge.getCachedBillingEntitlementsJson() || "{}");
                if (nativeCached && typeof nativeCached === "object") {
                    this.billingEntitlements = { ...this.billingEntitlements, ...nativeCached };
                }
            } catch (e) {}
        }

        window.onMarinextBillingCatalog = (jsonStr) => {
            try {
                const data = typeof jsonStr === "string" ? JSON.parse(jsonStr) : (jsonStr || {});
                this.billingCatalog = {
                    ready: Boolean(data.ready),
                    products: data.products || {},
                    error: data.error || ""
                };
                const vipScreen = document.getElementById("screen-vip-store");
                if (vipScreen && !vipScreen.classList.contains("hidden")) {
                    this.renderVipStoreUI();
                }
                if (this.isAndroidTvMode() && window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(120);
                }
            } catch (e) {}
        };

        window.onMarinextBillingEntitlements = (jsonStr) => {
            try {
                const ent = typeof jsonStr === "string" ? JSON.parse(jsonStr) : (jsonStr || {});
                const wasVip = this.hasVipPass();
                this.billingEntitlements = {
                    removeAdsLifetime: Boolean(ent.removeAdsLifetime),
                    tvFullUnlock: Boolean(ent.tvFullUnlock),
                    tvVipLifetime: Boolean(ent.tvVipLifetime),
                    starterPackOwned: Boolean(ent.starterPackOwned),
                    starterPackPurchaseTime: Number(ent.starterPackPurchaseTime) || 0,
                    starterPackBonusGranted: Boolean(ent.starterPackBonusGranted),
                    monotonicNowMs: Number(ent.monotonicNowMs) || 0,
                    vipPassActive: Boolean(ent.vipPassActive),
                    autoRenewing: Boolean(ent.autoRenewing),
                    activeProductId: ent.activeProductId || "",
                    activeBasePlanId: ent.activeBasePlanId || "",
                    purchaseTime: Number(ent.purchaseTime) || 0,
                    verifiedOnline: Boolean(ent.verifiedOnline)
                };
                if (this.billingEntitlements.starterPackBonusGranted && !this.starterPackBonusClaimed) {
                    this.starterPackBonusClaimed = true;
                }
                try {
                    localStorage.setItem("marinext2100_billing_cache_v1", JSON.stringify(this.billingEntitlements));
                } catch (e) {}

                const isVipNow = this.hasVipPass();
                let wasEverVip = false;
                try { wasEverVip = localStorage.getItem("marinext_was_ever_vip_v1") === "1"; } catch (e) {}
                if (isVipNow) {
                    if (this._preloadAdTimer) {
                        clearTimeout(this._preloadAdTimer);
                        this._preloadAdTimer = null;
                    }
                    this._rewardedAdPreloaded = false;
                    this._pendingVipExpiryFinalize = false;
                    this._vipExpiryGraceUntil = 0;
                    this._vipRevertToastShown = false;
                    if (ent.verifiedOnline) {
                        try {
                            localStorage.setItem("marinext_was_ever_vip_v1", "1");
                            if (ent.purchaseTime) localStorage.setItem("marinext_last_known_vip_pt_v1", String(ent.purchaseTime));
                        } catch (e) {}
                    }
                } else if (ent.verifiedOnline && (wasVip || (wasEverVip && !this.hasLifetimeNoAds()))) {
                    let storedPt = "";
                    let promptedPt = "";
                    try {
                        storedPt = localStorage.getItem("marinext_last_known_vip_pt_v1") || "";
                        promptedPt = localStorage.getItem("marinext_vip_expiry_prompted_pt") || "";
                    } catch (e) {}
                    const expiryKey = String(ent.purchaseTime || storedPt || "expired");
                    if (wasVip) {
                        this._vipExpiryGraceUntil = performance.now() + 300000;
                    }
                    if (wasVip || promptedPt !== expiryKey) {
                        this._vipExpiryWasColdStart = !wasVip;
                        this._pendingVipExpiryPromptKey = expiryKey;
                        this._pendingVipExpiryFinalize = true;
                    }
                }

                this.checkAndGrantEntitlementBonuses();
                if (!this._pendingVipExpiryFinalize) {
                    this.enforceVipEquipmentAccess();
                } else if (this.state !== "playing") {
                    this.finalizePendingVipExpiry();
                }
                this.updateVipEntryButtonsUI();
                this.updateMapUI();
                this.updateSettingsUI();
                this.syncAnalyticsUserProperties();
                const vipScreen = document.getElementById("screen-vip-store");
                if (vipScreen && !vipScreen.classList.contains("hidden")) {
                    this.renderVipStoreUI();
                }
                if (this.isAndroidTvMode() && window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                    window.MarinextTV.scheduleFocusSync(120);
                }
                const charScreen = document.getElementById("screen-character");
                if (charScreen && !charScreen.classList.contains("hidden")) {
                    this.renderCharacterItems();
                }
                const custScreen = document.getElementById("screen-customize");
                if (custScreen && !custScreen.classList.contains("hidden")) {
                    this.renderCustomizeItems();
                }
                const shopScreen = document.getElementById("screen-shop");
                if (shopScreen && !shopScreen.classList.contains("hidden")) {
                    this.openShop();
                }
                const insuffScreen = document.getElementById("screen-insufficient-balance");
                if (insuffScreen && !insuffScreen.classList.contains("hidden")) {
                    const ivb = document.getElementById("btn-insuff-vip");
                    if (ivb) ivb.classList.toggle("hidden", isVipNow);
                    const iwb = document.getElementById("btn-insuff-watch-ad");
                    if (iwb && isVipNow) {
                        iwb.classList.remove("tv-hide-ad-btn");
                    }
                }
                if (isVipNow && this.pendingVipPostPurchaseAction) {
                    const action = this.pendingVipPostPurchaseAction;
                    this.pendingVipPostPurchaseAction = null;
                    if (vipScreen) vipScreen.classList.add("hidden");
                    if (action === "time_ext" && this.state === "gameover" && this._isTimeExpiredModal) {
                        this.extendLevelTimeWithAd();
                        if (window.MarinextAnalytics) {
                            window.MarinextAnalytics.logEvent("vip_post_purchase_action", { action: "time_ext" });
                        }
                    } else if (action === "revive" && this.state === "gameover") {
                        this.revivePlayerWithAd();
                        if (window.MarinextAnalytics) {
                            window.MarinextAnalytics.logEvent("vip_post_purchase_action", { action: "revive" });
                        }
                    } else if (action === "double" && this.state === "victory" && !this.doubleRewardUsedInLevel) {
                        this.doubleVictoryRewardsWithAd();
                        if (window.MarinextAnalytics) {
                            window.MarinextAnalytics.logEvent("vip_post_purchase_action", { action: "double" });
                        }
                    }
                } else {
                    const modalScreen = document.getElementById("screen-modal");
                    if (modalScreen && !modalScreen.classList.contains("hidden")) {
                        const isTvModal = this.isAndroidTvMode();
                        const btModal = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
                        const tUiModal = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
                        const vrb = document.getElementById("btn-gameover-vip-revive");
                        if (vrb) vrb.classList.toggle("hidden", isVipNow || this.state !== "gameover");
                        const vdb = document.getElementById("btn-victory-vip-double");
                        if (vdb) vdb.classList.toggle("hidden", isVipNow || this.state !== "victory" || Boolean(this.doubleRewardUsedInLevel));
                        const vnb = document.getElementById("btn-modal-vip-nudge");
                        if (vnb) vnb.classList.toggle("hidden", isTvModal ? isVipNow : this.hasNoForcedAds());
                        if (isVipNow) {
                            const revBtn = document.getElementById("btn-ad-revive");
                            if (revBtn && this.state === "gameover" && !this._isTimeExpiredModal && !revBtn.classList.contains("hidden")) {
                                revBtn.textContent = isTvModal
                                    ? (btModal("tvBtnVipInstantRevive") || "⚡ VIP ANINDA CANLAN (+3 ♥ + 🛡)")
                                    : (btModal("btnVipInstantRevive") || "⚡ VIP ANINDA CANLAN (REKLAMSIZ • +3 ♥ + 🛡)");
                                revBtn.classList.remove("tv-hide-ad-btn");
                            }
                            const extBtn = document.getElementById("btn-ad-time-ext");
                            if (extBtn && this.state === "gameover" && this._isTimeExpiredModal) {
                                const stepIdx = Number(this.timeExtensionsUsed) || 0;
                                const maxSteps = TIME_EXTENSION_LADDER.length;
                                if (stepIdx < maxSteps) {
                                    const nextSec = TIME_EXTENSION_LADDER[stepIdx];
                                    extBtn.textContent = btModal(isTvModal ? "tvBtnVipTimeExt" : "btnVipTimeExt", { sec: nextSec, step: stepIdx + 1, max: maxSteps })
                                        || extBtn.textContent;
                                    extBtn.classList.remove("hidden", "tv-hide-ad-btn");
                                }
                            }
                            const dblBtn = document.getElementById("btn-ad-double");
                            if (dblBtn && this.state === "victory" && !this.doubleRewardUsedInLevel) {
                                dblBtn.textContent = btModal(isTvModal ? "tvBtnVipInstantDoubleUnlimited" : "btnVipInstantDoubleUnlimited")
                                    || tUiModal("btnVipInstantDoubleUnlimited")
                                    || "⚡ VIP ANINDA 2x ÖDÜL AL (SINIRSIZ • REKLAMSIZ)";
                                dblBtn.classList.remove("hidden", "tv-hide-ad-btn");
                            }
                            const bossPowBtnModal = document.getElementById("btn-ad-boss-powerup");
                            if (bossPowBtnModal && this.state === "gameover" && !bossPowBtnModal.classList.contains("hidden")) {
                                bossPowBtnModal.textContent = btModal("btnVipBossPowerup") || bossPowBtnModal.textContent;
                                bossPowBtnModal.classList.remove("tv-hide-ad-btn");
                            }
                        }
                    }
                }
                if (ent.userRestore) {
                    const hasAnyRestored = this.hasNoForcedAds();
                    const msgKey = hasAnyRestored ? "toastRestoreSuccess" : "toastRestoreNone";
                    const msgColor = hasAnyRestored ? "#06d6a0" : "#ffd166";
                    const fallback = hasAnyRestored
                        ? "✅ Satın alımların Google Play hesabından başarıyla senkronlandı!"
                        : "ℹ️ Bu Google hesabında aktif VIP veya Ömür Boyu paket bulunamadı.";
                    this.showQuickToast(
                        (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, msgKey)) || fallback,
                        msgColor
                    );
                }
            } catch (e) {}
        };

        window.onMarinextTvExternalFallback = () => {
            try {
                const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "tvBrowserUnavailable"))
                    || "ℹ️ Destek & Sürüm Notları: https://cgstudiohome.com/marinext2100/ • E-posta: info@erpdanisman.com";
                this.showQuickToast(msg, "#38bdf8", 4800);
            } catch (e) {}
        };

        window.onMarinextNativeToast = (msgKey, fallbackText) => {
            try {
                const localized = (window.getMarinextBillingText && msgKey)
                    ? window.getMarinextBillingText(this.lang, msgKey)
                    : "";
                const finalMsg = localized || fallbackText || "";
                if (finalMsg) this.showQuickToast(finalMsg, "#38bdf8", 3400);
            } catch (e) {}
        };

        window.onMarinextBillingResult = (jsonStr) => {
            try {
                this._billingFlowActive = false;
                if (this._billingFlowTimer) {
                    clearTimeout(this._billingFlowTimer);
                    this._billingFlowTimer = null;
                }
                const res = typeof jsonStr === "string" ? JSON.parse(jsonStr) : (jsonStr || {});
                const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
                if (res.status === "purchased" || res.status === "already_owned") {
                    if (window.sfx && typeof window.sfx.buy === "function") window.sfx.buy();
                    this.showQuickToast(bt("toastPurchaseSuccess") || "🎉 İşlem tamamlandı! Ayrıcalıkların hesabına tanımlandı.", "#06d6a0");
                    if (res.status === "purchased" && window.MarinextAnalytics) {
                        const apid = res.productId || this.billingEntitlements.activeProductId || "vip_or_lifetime";
                        const abase = res.basePlanId || this.billingEntitlements.activeBasePlanId
                            || ((this.billingEntitlements.tvVipLifetime || this.billingEntitlements.removeAdsLifetime || this.billingEntitlements.tvFullUnlock) ? "lifetime" : "unknown");
                        const catProducts = (this.billingCatalog && this.billingCatalog.products) || {};
                        const catItem = catProducts[abase] || catProducts[apid] || null;
                        const rawMicros = Number(catItem && catItem.micros) || 0;
                        const priceVal = rawMicros > 0 ? Number((rawMicros / 1000000).toFixed(2)) : undefined;
                        const priceCur = (catItem && catItem.currency) ? String(catItem.currency) : undefined;
                        const purParams = {
                            product_id: apid,
                            base_plan: abase,
                            source: this._vipStoreSource || "vip_store",
                            transaction_id: String(res.orderId || "")
                        };
                        if (priceVal !== undefined) {
                            purParams.price_value = priceVal;
                            purParams.value = priceVal;
                        }
                        if (priceCur) {
                            purParams.price_currency = priceCur;
                            purParams.currency = priceCur;
                        }
                        window.MarinextAnalytics.logEvent("purchase_completed", purParams);
                    }
                    this.updateMapUI();
                    this.updateVipEntryButtonsUI();
                    this.syncAnalyticsUserProperties();
                } else if (res.status === "pending") {
                    this.showQuickToast(bt("toastPurchasePending") || "⏳ Ödeme Google Play tarafından onaylanıyor.", "#ffd166");
                } else if (res.status === "canceled") {
                    this.showQuickToast(bt("toastPurchaseCanceled") || "ℹ️ Satın alma iptal edildi.", "#94a3b8");
                } else if (res.status === "error") {
                    this.showQuickToast(bt("toastPurchaseError") || "⚠️ Google Play mağaza bağlantısı şu anda yanıt vermiyor.", "#f87171");
                }
                this.renderVipStoreUI();
            } catch (e) {}
        };

        setTimeout(() => {
            this.checkAndGrantEntitlementBonuses();
            this.updateVipEntryButtonsUI();
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.queryBillingCatalog === "function") {
                try { window.MarinextCloudBridge.queryBillingCatalog(); } catch (e) {}
            }
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.queryBillingPurchases === "function") {
                try { window.MarinextCloudBridge.queryBillingPurchases(false); } catch (e) {}
            }
        }, 1400);

        if (!this._billingSyncInterval) {
            this._billingSyncInterval = setInterval(() => {
                if (
                    this.hasVipPass() &&
                    window.MarinextCloudBridge &&
                    typeof window.MarinextCloudBridge.queryBillingPurchases === "function"
                ) {
                    try { window.MarinextCloudBridge.queryBillingPurchases(false); } catch (e) {}
                }
            }, 45000);
        }
    }

    isAndroidTvMode() {
        return Boolean(window.MarinextTV && window.MarinextTV.isTvMode);
    }

    hasTvFullAccess() {
        if (!this.isAndroidTvMode()) return true;
        const ent = this.billingEntitlements || {};
        return Boolean(
            this.hasVipPass() ||
            ent.tvFullUnlock ||
            ent.removeAdsLifetime ||
            this._devAct2Override
        );
    }

    getEffectiveTvFreeLevelLimit() {
        return (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.tvFreeLevelLimit) || 10;
    }

    isLevelLockedByTvDemo(levelIdx, isTroll = false, isAct2 = false) {
        if (!this.isAndroidTvMode()) return false;
        if (this.hasTvFullAccess()) return false;
        if (isTroll || isAct2) return true;
        const limit = this.getEffectiveTvFreeLevelLimit();
        return Number(levelIdx) >= limit;
    }

    renderTermsModalUI() {
        const bt = (k) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k) : "");
        const setTxt = (id, key) => {
            const el = document.getElementById(id);
            const val = bt(key);
            if (el && val) el.textContent = val;
        };
        setTxt("terms-modal-title", "termsTitle");
        setTxt("terms-modal-meta", "termsMeta");
        setTxt("terms-web-label", "termsWebLabel");
        setTxt("terms-contact-label", "termsContactLabel");
        setTxt("btn-terms-open-web", "termsOpenWeb");
        setTxt("btn-close-terms", "termsCloseBtn");
        const bodyEl = document.getElementById("terms-dynamic-content");
        const html = bt("termsBodyHtml");
        if (bodyEl && html) bodyEl.innerHTML = html;
        const webBtn = document.getElementById("btn-terms-open-web");
        if (webBtn) {
            webBtn.classList.toggle("hidden", this.isAndroidTvMode() && this.isNativeAndroid());
        }
    }

    openTermsModal() {
        this.renderTermsModalUI();
        const modal = document.getElementById("screen-terms");
        if (modal) modal.classList.remove("hidden");
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(60);
        }
    }

    openExternalUrlSafe(url) {
        if (!url) return;
        if (this.isAndroidTvMode() && this.isNativeAndroid()) {
            const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "tvBrowserUnavailable"))
                || "ℹ️ Destek & Sürüm Notları: https://cgstudiohome.com/marinext2100/ • E-posta: info@erpdanisman.com";
            this.showQuickToast(msg, "#38bdf8", 4800);
            return;
        }
        try {
            this._externalUiActive = true;
            if (this._externalUiTimer) clearTimeout(this._externalUiTimer);
            this._externalUiTimer = setTimeout(() => {
                this._externalUiActive = false;
                this._externalUiTimer = null;
            }, 10000);
            window.open(url, "_blank", "noopener");
        } catch (e) {}
    }

    hasLifetimeNoAds() {
        return Boolean(
            this.billingEntitlements && (
                this.billingEntitlements.removeAdsLifetime ||
                this.billingEntitlements.tvFullUnlock ||
                this.billingEntitlements.tvVipLifetime
            )
        );
    }

    hasStarterAdFreeActive() {
        const ent = this.billingEntitlements || {};
        if (!ent.starterPackOwned) return false;
        const pt = Number(ent.starterPackPurchaseTime) || 0;
        if (pt <= 0) return false;
        const days = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.starterPackAdFreeDays) || 7;
        const effNow = Math.max(Date.now(), Number(ent.monotonicNowMs) || 0);
        const elapsed = effNow - pt;
        return elapsed >= -300000 && elapsed < (days * 86400000);
    }

    getStarterAdFreeDaysLeft() {
        if (!this.hasStarterAdFreeActive()) return 0;
        const ent = this.billingEntitlements || {};
        const pt = Number(ent.starterPackPurchaseTime) || 0;
        const days = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.starterPackAdFreeDays) || 7;
        const effNow = Math.max(Date.now(), Number(ent.monotonicNowMs) || 0);
        return Math.max(1, Math.ceil((pt + (days * 86400000) - effNow) / 86400000));
    }

    hasNoForcedAds() {
        return Boolean(
            this.hasVipPass() ||
            this.hasLifetimeNoAds() ||
            this.hasStarterAdFreeActive()
        );
    }

    hasVipPass() {
        return Boolean(
            this.billingEntitlements &&
            (this.billingEntitlements.vipPassActive || this.billingEntitlements.tvVipLifetime)
        );
    }

    enforceVipEquipmentAccess(opts = {}) {
        if (!this.billingEntitlements || !this.billingEntitlements.verifiedOnline || this.hasVipPass()) {
            return false;
        }
        if (this._pendingVipExpiryFinalize && this.state === "playing") {
            return false;
        }
        const { silent = false, skipUiRefresh = false } = opts || {};
        let changed = false;
        if (Array.isArray(this.enabledVipUpgrades) && this.enabledVipUpgrades.length > 0) {
            this.enabledVipUpgrades = [];
            changed = true;
        }
        if (Array.isArray(this.enabledVipMk2) && this.enabledVipMk2.length > 0) {
            this.enabledVipMk2 = [];
            changed = true;
        }
        const heroObj = HERO_CHARACTERS_CATALOG.find((h) => h.id === (this.equippedHeroChar || "default"));
        if (heroObj && (heroObj.vipOnly || (heroObj.vipEarlyAccess && !(this.ownedCharacters || []).includes(heroObj.id)))) {
            this.equippedHeroChar = "default";
            changed = true;
        }
        const hmItem = CUSTOMIZE_CATALOG.find((i) => i.category === "helmet" && i.value === this.equippedHelmet);
        if (hmItem && hmItem.vipOnly) {
            this.equippedHelmet = "crest";
            changed = true;
        }
        const bgItem = CUSTOMIZE_CATALOG.find((i) => i.category === "backGear" && i.value === this.equippedBackGear);
        if (bgItem && bgItem.vipOnly) {
            this.equippedBackGear = "katana";
            changed = true;
        }
        const skItem = CUSTOMIZE_CATALOG.find((i) => i.category === "skin" && i.value === this.equippedSkin);
        if (skItem && skItem.vipOnly) {
            this.equippedSkin = "cyan";
            changed = true;
        }
        const vsItem = CUSTOMIZE_CATALOG.find((i) => i.category === "visor" && i.value === this.equippedVisor);
        if (vsItem && vsItem.vipOnly) {
            this.equippedVisor = "slit";
            changed = true;
        }
        const auItem = CUSTOMIZE_CATALOG.find((i) => i.category === "aura" && i.value === this.equippedAura);
        if (auItem && auItem.vipOnly) {
            this.equippedAura = "none";
            changed = true;
        }
        const caItem = CUSTOMIZE_CATALOG.find((i) => i.category === "cape" && i.value === this.equippedCape);
        if (caItem && caItem.vipOnly) {
            this.equippedCape = "#ff2a85";
            changed = true;
        }
        if (changed) {
            if (this.player) {
                this.player.heroCharId = this.equippedHeroChar;
                this.player.helmetId = this.equippedHelmet;
                this.player.backGearId = this.equippedBackGear;
                this.player.skinId = this.equippedSkin;
                this.player.visorId = this.equippedVisor;
                this.player.auraId = this.equippedAura;
                this.player.capeColor = this.equippedCape;
            }
            if (this.previewDummy) {
                this.previewDummy.heroCharId = this.equippedHeroChar;
                this.previewDummy.helmetId = this.equippedHelmet;
                this.previewDummy.backGearId = this.equippedBackGear;
                this.previewDummy.skinId = this.equippedSkin;
                this.previewDummy.visorId = this.equippedVisor;
                this.previewDummy.auraId = this.equippedAura;
                this.previewDummy.capeColor = this.equippedCape;
            }
            if (this.charPreviewDummy) {
                this.charPreviewDummy.heroCharId = this.equippedHeroChar;
            }
            this.saveProgress();
            if (!skipUiRefresh) {
                if (typeof this.updateProfileDisplay === "function") {
                    this.updateProfileDisplay();
                }
                if (typeof this.updateMapUI === "function") {
                    this.updateMapUI();
                }
            }
            if (!silent && !this._vipRevertToastShown) {
                this._vipRevertToastShown = true;
                const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastVipExpiredRevert"))
                    || "ℹ️ VIP süresi dolduğu için VIP ekipmanlar varsayılana döndürüldü.";
                this.showQuickToast(msg, "#94a3b8");
            }
        }
        return changed;
    }

    getLocalDateKey() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    getRemainingVipAdSkips() {
        const quota = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.dailySkipQuota) || 5;
        const today = this.getLocalDateKey();
        if (this.vipDailySkipDate !== today) return quota;
        return Math.max(0, quota - (Number(this.vipDailySkipUsed) || 0));
    }

    consumeVipAdSkip() {
        const today = this.getLocalDateKey();
        if (this.vipDailySkipDate !== today) {
            this.vipDailySkipDate = today;
            this.vipDailySkipUsed = 0;
        }
        this.vipDailySkipUsed = (Number(this.vipDailySkipUsed) || 0) + 1;
        this.saveProgress();
        this.updateVipEntryButtonsUI();
    }

    triggerOptionalRewardOrVipSkip(placement, adTitle, adDesc, onGrant) {
        if (this.hasVipPass()) {
            if (this.getRemainingVipAdSkips() > 0) {
                this.consumeVipAdSkip();
                if (window.sfx && typeof window.sfx.emerald === "function") {
                    window.sfx.emerald();
                }
                if (typeof onGrant === "function") {
                    onGrant();
                }
                const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastVipInstantUsed"))
                    || "👑 VIP ayrıcalığı kullanıldı! Reklamsız anında ödül hesaba eklendi.";
                this.showQuickToast(msg, "#ffd166");
                if (window.MarinextAnalytics) {
                    window.MarinextAnalytics.logEvent("vip_instant_reward_used", { placement: placement || "reward" });
                }
                this.updateVipEntryButtonsUI();
                return;
            }
            const maxQuota = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.dailySkipQuota) || 5;
            const quotaMsg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastVipQuotaExhausted", { max: maxQuota }))
                || `✅ Bugünkü ${maxQuota}/${maxQuota} VIP bonus hakkın doldu! Bölümleri oynayarak kazanabilir veya yarın tekrar alabilirsin.`;
            this.showQuickToast(quotaMsg, "#ffd166", 3600);
            this.updateVipEntryButtonsUI();
            return;
        }
        this.showRewardedAd(adTitle, adDesc, onGrant, { placement: placement || "reward" });
    }

    canClaimDailyVipChest() {
        if (!this.hasVipPass()) return false;
        const today = this.getLocalDateKey();
        return this.vipDailySalaryDate !== today;
    }

    claimDailyVipChest() {
        const t = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
        if (!this.hasVipPass()) {
            this.openVipStore("vip_daily_chest");
            return false;
        }
        const today = this.getLocalDateKey();
        if (this.vipDailySalaryDate === today) {
            this.showQuickToast(t("toastVipChestAlready") || "✅ Bugünkü VIP Hazine Sandığını zaten aldın! Yarın tekrar gel.", "#6ee7b7", 3000);
            return false;
        }
        const cfg = window.MARINEXT_BILLING_CONFIG || {
            vipDailyCoins: 250,
            vipDailyEmeralds: 20,
            vipDailyCrystals: 40
        };
        const coins = cfg.vipDailyCoins || 250;
        const emeralds = cfg.vipDailyEmeralds || 20;
        const crystals = cfg.vipDailyCrystals || 40;
        this.vipDailySalaryDate = today;
        this.addGoldCoins(coins, true);
        this.addEmeralds(emeralds, true);
        this.addCrystals(crystals, true);
        if (window.sfx && typeof window.sfx.victory === "function") window.sfx.victory();
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("vip_daily_chest_claimed", { coins, emeralds, crystals });
        }
        const msg = t("toastVipChestClaimed", { coins, emeralds, crystals })
            || `🎁 Günlük VIP Sandığı açıldı: +${coins} ✪ Coin, +${emeralds} ❖ Zümrüt & +${crystals} ◆ Kristal!`;
        this.showQuickToast(msg, "#ffd166", 4200);
        this.saveProgress(true);
        this.updateVipEntryButtonsUI();
        this.updateMapUI();
        this.renderCustomizeItems();
        this.renderCharacterItems();
        if (document.getElementById("screen-vip-store") && !document.getElementById("screen-vip-store").classList.contains("hidden")) {
            this.renderVipStoreUI();
        }
        if (this.player) this.updateHUD();
        return true;
    }

    checkAndGrantEntitlementBonuses() {
        const cfg = window.MARINEXT_BILLING_CONFIG || {
            vipDailyCoins: 250,
            vipDailyEmeralds: 20,
            vipDailyCrystals: 40,
            lifetimeCoins: 400,
            lifetimeEmeralds: 30,
            lifetimeCrystals: 60
        };
        let grantedAny = false;

        if (this.billingEntitlements && (this.billingEntitlements.removeAdsLifetime || this.billingEntitlements.tvVipLifetime) && !this.lifetimeBonusClaimed) {
            this.lifetimeBonusClaimed = true;
            this.addGoldCoins(cfg.lifetimeCoins || 400, false);
            this.addEmeralds(cfg.lifetimeEmeralds || 30, false);
            this.addCrystals(cfg.lifetimeCrystals || 60, false);
            grantedAny = true;
            const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastLifetimeBonus", {
                coins: cfg.lifetimeCoins || 400,
                emeralds: cfg.lifetimeEmeralds || 30,
                crystals: cfg.lifetimeCrystals || 60
            })) || `🛡️ Ömür Boyu Reklamsız Paket aktif! +${cfg.lifetimeCoins || 400} ✪ Coin, +${cfg.lifetimeEmeralds || 30} ❖ Zümrüt & +${cfg.lifetimeCrystals || 60} ◆ Kristal!`;
            setTimeout(() => this.showQuickToast(msg, "#06d6a0"), 600);
        }

        if (
            this.billingEntitlements &&
            this.billingEntitlements.starterPackOwned &&
            !this.starterPackBonusClaimed &&
            !this.billingEntitlements.starterPackBonusGranted
        ) {
            this.starterPackBonusClaimed = true;
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.markStarterPackBonusGranted === "function") {
                try { window.MarinextCloudBridge.markStarterPackBonusGranted(); } catch (e) {}
            }
            const sCoins = Number(cfg.starterPackCoins) || 0;
            const sEmeralds = Number(cfg.starterPackEmeralds) || 500;
            const sCrystals = Number(cfg.starterPackCrystals) || 0;
            const sDays = Number(cfg.starterPackAdFreeDays) || 7;
            if (sCoins > 0) this.addGoldCoins(sCoins, false);
            if (sEmeralds > 0) this.addEmeralds(sEmeralds, false);
            if (sCrystals > 0) this.addCrystals(sCrystals, false);
            grantedAny = true;
            const sMsg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastStarterPackBonus", {
                coins: sCoins,
                emeralds: sEmeralds,
                crystals: sCrystals,
                days: sDays
            })) || `🚀 Başlangıç Paketi aktif! +${sEmeralds} ❖ Zümrüt & ${sDays} gün reklamsız deneyim hesabına tanımlandı!`;
            setTimeout(() => this.showQuickToast(sMsg, "#06d6a0"), 900);
        }

        if (grantedAny) {
            this.saveProgress(true);
            this.updateMapUI();
            if (this.player) this.updateHUD();
        }
        this.updateVipEntryButtonsUI();
    }

    getVipPriceDisplay(planKey) {
        const products = (this.billingCatalog && this.billingCatalog.products) || {};
        if (products[planKey] && products[planKey].price) {
            return products[planKey].price;
        }
        const cfg = window.MARINEXT_BILLING_CONFIG || {};
        const fallbacks = (cfg.fallbackPrices && ((this.lang === "tr" ? cfg.fallbackPrices.tr : cfg.fallbackPrices.global))) || {};
        return fallbacks[planKey] || "...";
    }

    updateVipEntryButtonsUI() {
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const maxQuota = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.dailySkipQuota) || 5;
        const left = this.getRemainingVipAdSkips();
        const isTv = this.isAndroidTvMode();

        const btnMapVip = document.getElementById("btn-map-vip");
        if (btnMapVip) {
            btnMapVip.classList.remove("vip-state-vip", "vip-state-lifetime");
            const isLifetimeVip = Boolean(this.billingEntitlements && this.billingEntitlements.tvVipLifetime);
            if (isLifetimeVip) {
                btnMapVip.textContent = bt("btnMapVipLifetime") || "💎 VIP ÖMÜR BOYU";
                btnMapVip.classList.add("vip-state-vip");
            } else if (this.hasVipPass()) {
                const isCanceling = Boolean(this.billingEntitlements.verifiedOnline && !this.billingEntitlements.autoRenewing);
                btnMapVip.textContent = isCanceling
                    ? (bt("btnMapVipCanceling") || "👑 VIP (SÜRE SONUNA DEK)")
                    : (bt("btnMapVipActive") || "👑 VIP AKTİF");
                btnMapVip.classList.add("vip-state-vip");
            } else if (isTv && !this.hasTvFullAccess()) {
                btnMapVip.textContent = bt("tvBtnMapUnlock") || "👑 TAM SÜRÜM / VIP";
            } else if (isTv && this.hasTvFullAccess()) {
                btnMapVip.textContent = bt("tvBtnMapFullActive") || "📺 TV TAM SÜRÜM ✓";
                btnMapVip.classList.add("vip-state-lifetime");
            } else if (this.hasLifetimeNoAds()) {
                btnMapVip.textContent = bt("btnMapNoAdsActive") || "🛡️ REKLAMSIZ";
                btnMapVip.classList.add("vip-state-lifetime");
            } else if (this.hasStarterAdFreeActive()) {
                const sDaysLeft = this.getStarterAdFreeDaysLeft();
                btnMapVip.textContent = bt("btnMapStarterActive", { days: sDaysLeft }) || `🚀 REKLAMSIZ (${sDaysLeft}G)`;
                btnMapVip.classList.add("vip-state-lifetime");
            } else {
                btnMapVip.textContent = bt("btnMapVip") || "👑 VIP / REKLAMSIZ";
            }
        }

        const btnMapVipChest = document.getElementById("btn-map-vip-chest");
        if (btnMapVipChest) {
            const tUi = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
            if (this.hasVipPass()) {
                btnMapVipChest.classList.remove("hidden");
                const ready = this.canClaimDailyVipChest();
                btnMapVipChest.classList.toggle("chest-claimed", !ready);
                btnMapVipChest.textContent = ready
                    ? (tUi("btnMapVipChestReady") || "🎁 VIP SANDIK AL")
                    : (tUi("btnMapVipChestDone") || "✓ VIP SANDIK");
            } else {
                btnMapVipChest.classList.add("hidden");
            }
        }

        const btnSettingsVip = document.getElementById("btn-settings-vip");
        if (btnSettingsVip) {
            if (isTv) {
                btnSettingsVip.textContent = (this.hasVipPass() || this.hasTvFullAccess())
                    ? (bt("tvBtnSettingsVipActive") || "👑 TV Tam Sürüm / VIP Durumu (Aktif ✓)")
                    : (bt("tvBtnSettingsVip") || "👑 TV Tam Sürüm & TV + Mobil VIP");
            } else {
                btnSettingsVip.textContent = this.hasNoForcedAds()
                    ? (bt("btnSettingsVipActive") || "👑 VIP / Reklamsız Durumu (Aktif ✓)")
                    : (bt("btnSettingsVip") || "👑 VIP Pass & Reklamları Kaldır");
            }
        }

        const shopBanner = document.getElementById("shop-vip-banner");
        if (shopBanner) {
            shopBanner.classList.toggle("hidden", this.hasVipPass());
            const bTitle = document.getElementById("shop-vip-banner-title");
            const bDesc = document.getElementById("shop-vip-banner-desc");
            const bBtn = document.getElementById("btn-shop-vip");
            if (bTitle) {
                bTitle.textContent = isTv
                    ? (bt("tvShopVipBannerTitle") || "👑 TV Tam Sürüm & TV + Mobil Ortak VIP Ayrıcalıkları")
                    : (bt("shopVipBannerTitle") || "🛡️ Kesintisiz Reklamsız Oynanış & VIP Ayrıcalıklar");
            }
            if (bDesc) {
                bDesc.textContent = isTv
                    ? (bt("tvShopVipBannerDesc") || "")
                    : (bt("shopVipBannerDesc") || "");
            }
            if (bBtn) bBtn.textContent = bt("shopVipBannerBtn") || "Seçenekleri Gör";
        }

        const btnChestChar = document.getElementById("btn-ad-chest-char");
        const btnChestCust = document.getElementById("btn-ad-chest-cust");
        const isVip = this.hasVipPass();
        if (isVip && left > 0) {
            const chestKey = isTv ? "tvBtnVipInstantChest" : "btnVipInstantChest";
            const chestTxt = bt(chestKey, { left, max: maxQuota }) || `⚡ VIP Hazine Sandığı (${left}/${maxQuota})`;
            if (btnChestChar) {
                btnChestChar.disabled = false;
                btnChestChar.style.opacity = "1";
                btnChestChar.textContent = chestTxt;
                btnChestChar.classList.remove("tv-hide-ad-btn");
            }
            if (btnChestCust) {
                btnChestCust.disabled = false;
                btnChestCust.style.opacity = "1";
                btnChestCust.textContent = chestTxt;
                btnChestCust.classList.remove("tv-hide-ad-btn");
            }
        } else if (isVip && left <= 0) {
            const exhaustedTxt = bt("btnVipQuotaExhausted", { max: maxQuota }) || `✅ Bugünkü VIP Hediye Hakkı Doldu (0/${maxQuota})`;
            if (btnChestChar) {
                btnChestChar.disabled = true;
                btnChestChar.style.opacity = "0.58";
                btnChestChar.textContent = exhaustedTxt;
                btnChestChar.classList.remove("tv-hide-ad-btn");
            }
            if (btnChestCust) {
                btnChestCust.disabled = true;
                btnChestCust.style.opacity = "0.58";
                btnChestCust.textContent = exhaustedTxt;
                btnChestCust.classList.remove("tv-hide-ad-btn");
            }
        } else {
            const defaultChar = (window.getMarinextUiText && window.getMarinextUiText(this.lang, "btnAdChestChar")) || "✪ +80 Coin Kazan & Reklam İzle";
            const defaultCust = (window.getMarinextUiText && window.getMarinextUiText(this.lang, "btnAdChestCust")) || "🎁 +15 ❖ Zümrüt & +60 ✪ Coin Kazan • Reklam İzle";
            if (btnChestChar) {
                btnChestChar.disabled = false;
                btnChestChar.style.opacity = "1";
                btnChestChar.textContent = defaultChar;
                btnChestChar.classList.toggle("tv-hide-ad-btn", isTv);
            }
            if (btnChestCust) {
                btnChestCust.disabled = false;
                btnChestCust.style.opacity = "1";
                btnChestCust.textContent = defaultCust;
                btnChestCust.classList.toggle("tv-hide-ad-btn", isTv);
            }
        }
    }

    openVipStore(source = "map") {
        this._vipStoreSource = source || "map";
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("vip_store_opened", { source });
        }
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.queryBillingCatalog === "function") {
            try { window.MarinextCloudBridge.queryBillingCatalog(); } catch (e) {}
        }
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.queryBillingPurchases === "function") {
            try { window.MarinextCloudBridge.queryBillingPurchases(false); } catch (e) {}
        }
        this.renderVipStoreUI();
        const modal = document.getElementById("screen-vip-store");
        if (modal) modal.classList.remove("hidden");
    }

    closeVipStore() {
        window.sfx.coin();
        if (!this.hasVipPass()) {
            this.pendingVipPostPurchaseAction = null;
        }
        const modal = document.getElementById("screen-vip-store");
        if (modal) modal.classList.add("hidden");
    }

    renderVipStoreUI() {
        const bt = (k, v) => (window.getMarinextBillingText ? window.getMarinextBillingText(this.lang, k, v) : "");
        const maxQuota = (window.MARINEXT_BILLING_CONFIG && window.MARINEXT_BILLING_CONFIG.dailySkipQuota) || 5;
        const left = this.getRemainingVipAdSkips();
        const isTv = this.isAndroidTvMode();
        const effTvLimit = this.getEffectiveTvFreeLevelLimit();
        const tvVars = { limit: effTvLimit, next: effTvLimit + 1 };

        const titleEl = document.getElementById("vip-modal-title");
        const subEl = document.getElementById("vip-modal-sub");
        if (titleEl) {
            titleEl.textContent = (isTv ? bt("tvModalTitle") : bt("modalTitle")) || "👑 REKLAMSIZ DENEYİM & VIP PASS";
        }
        if (subEl) {
            subEl.textContent = (isTv ? bt("tvModalSub", tvVars) : bt("modalSub")) || "";
        }

        const gateNoticeEl = document.getElementById("vip-tv-gate-notice");
        if (gateNoticeEl) {
            const fromGate = isTv && !this.hasTvFullAccess() && (this._vipStoreSource === "tv_level_gate" || this._vipStoreSource === "tv_troll_gate");
            gateNoticeEl.classList.toggle("hidden", !fromGate);
            if (fromGate) {
                gateNoticeEl.textContent = bt("tvGateNotice", tvVars) || "";
            }
        }

        const activeBanner = document.getElementById("vip-active-banner");
        const activeBannerTxt = document.getElementById("vip-active-banner-text");
        if (activeBanner && activeBannerTxt) {
            let bannerChestBtn = document.getElementById("btn-vip-banner-daily-chest");
            if (this.billingEntitlements && this.billingEntitlements.tvVipLifetime) {
                activeBannerTxt.textContent = bt("tvActiveBannerVipLifetime") || "💎 Ömür Boyu VIP & Tam Sürüm Aktif";
                activeBanner.classList.remove("hidden");
            } else if (this.hasVipPass()) {
                const renewSuffix = this.billingEntitlements.autoRenewing
                    ? (bt("activeBannerRenewOn") || "Otomatik yenileme açık")
                    : (bt("activeBannerRenewOff") || "Dönem sonunda yenilenmeyecek");
                activeBannerTxt.textContent = `${bt("activeBannerVip", { left, max: maxQuota })} (${renewSuffix})`;
                activeBanner.classList.remove("hidden");
            } else if (isTv && (this.billingEntitlements.tvFullUnlock || this.billingEntitlements.removeAdsLifetime)) {
                activeBannerTxt.textContent = bt("tvActiveBannerFull") || "🎮 Android TV Tam Sürüm Aktif • Tüm 150 Kampanya & 50 Trol Bölümü açık!";
                activeBanner.classList.remove("hidden");
            } else if (this.hasLifetimeNoAds()) {
                activeBannerTxt.textContent = bt("activeBannerLifetime") || "🛡️ Ömür Boyu Reklamsız Paket Aktif";
                activeBanner.classList.remove("hidden");
            } else if (this.hasStarterAdFreeActive()) {
                activeBannerTxt.textContent = bt("activeBannerStarter", { days: this.getStarterAdFreeDaysLeft() }) || "🚀 Başlangıç Paketi Aktif";
                activeBanner.classList.remove("hidden");
            } else {
                activeBanner.classList.add("hidden");
            }
            if (this.hasVipPass() && !activeBanner.classList.contains("hidden")) {
                if (!bannerChestBtn) {
                    bannerChestBtn = document.createElement("button");
                    bannerChestBtn.id = "btn-vip-banner-daily-chest";
                    bannerChestBtn.type = "button";
                    bannerChestBtn.style.marginLeft = "auto";
                    bannerChestBtn.addEventListener("click", () => this.claimDailyVipChest());
                    activeBanner.appendChild(bannerChestBtn);
                }
                const tUi = (k, v) => (window.getMarinextUiText ? window.getMarinextUiText(this.lang, k, v) : "");
                const chestReady = this.canClaimDailyVipChest();
                bannerChestBtn.className = `vip-daily-chest-btn ${chestReady ? "" : "chest-claimed"}`.trim();
                bannerChestBtn.textContent = chestReady
                    ? (tUi("btnMapVipChestReady") || "🎁 VIP SANDIK AL")
                    : (tUi("btnMapVipChestDone") || "✓ VIP SANDIK");
            } else if (bannerChestBtn) {
                bannerChestBtn.remove();
            }
        }

        const perksRow = document.getElementById("vip-perks-row");
        if (perksRow) {
            const perks = isTv
                ? [
                    { icon: "🎮", title: bt("tvPerkAllLevelsTitle", tvVars), desc: bt("tvPerkAllLevelsDesc", tvVars) },
                    { icon: "⚡", title: bt("perkVipInstantTitle"), desc: bt("perkVipInstantDesc") },
                    { icon: "📺", title: bt("tvPerkCrossDeviceTitle"), desc: bt("tvPerkCrossDeviceDesc") }
                ]
                : [
                    { icon: "🚫", title: bt("perkNoAdsTitle"), desc: bt("perkNoAdsDesc") },
                    { icon: "⚡", title: bt("perkVipInstantTitle"), desc: bt("perkVipInstantDesc") },
                    { icon: "🛡️", title: bt("perkLifetimeTitle"), desc: bt("perkLifetimeDesc", tvVars) }
                ];
            perksRow.innerHTML = perks.map((p) => `
                <div class="vip-perk-chip">
                    <span class="vip-perk-icon">${p.icon}</span>
                    <div>
                        <strong>${p.title}</strong>
                        <span>${p.desc}</span>
                    </div>
                </div>
            `).join("");
        }

        const grid = document.getElementById("vip-plans-grid");
        if (grid) {
            const vipActive = this.hasVipPass();
            const activeBase = this.billingEntitlements.activeBasePlanId || "";
            const lifetimeOwned = Boolean(
                this.billingEntitlements.removeAdsLifetime ||
                this.billingEntitlements.tvFullUnlock ||
                this.billingEntitlements.tvVipLifetime
            );
            const tvFullOwned = this.hasTvFullAccess();
            const tvVipLifeOwned = Boolean(this.billingEntitlements.tvVipLifetime);
            const unknownActiveSub = Boolean(vipActive && !tvVipLifeOwned && !activeBase);
            const canUpgradeToVip = Boolean((tvFullOwned || lifetimeOwned) && !vipActive);
            const vipPassBullets = bt("vipPassBullets", tvVars);
            const vipScope = bt("deviceScopeAll") || "📺 TV • 📱 Telefon • 📲 Tablet";
            const mobTvScope = bt("deviceScopeMobTv") || "📱 Telefon • 📲 Tablet • 📺 TV";
            const subCta = (isOwned) => {
                if (isOwned) return bt("btnActivePlan");
                if (unknownActiveSub) return bt("btnManageSub") || "⚙️ Aboneliği Yönet";
                return canUpgradeToVip ? (bt("btnUpgradeToVip") || bt("btnSubscribe")) : bt("btnSubscribe");
            };

            const commonVipPlans = [
                {
                    key: "vip-monthly-1m",
                    productId: "marinext_vip_pass",
                    productType: "subs",
                    basePlanId: "vip-monthly-1m",
                    cls: "plan-monthly",
                    tag: bt("tagFlexible"),
                    deviceScope: vipScope,
                    title: bt("planMonthlyTitle"),
                    period: bt("planMonthlyPeriod"),
                    desc: bt("planMonthlyDesc"),
                    bullets: vipPassBullets,
                    owned: (vipActive && activeBase === "vip-monthly-1m") || tvVipLifeOwned,
                    disabled: (vipActive && activeBase === "vip-monthly-1m") || tvVipLifeOwned,
                    manageOnly: unknownActiveSub,
                    cta: subCta((vipActive && activeBase === "vip-monthly-1m") || tvVipLifeOwned)
                },
                {
                    key: "vip-quarterly-3m",
                    productId: "marinext_vip_pass",
                    productType: "subs",
                    basePlanId: "vip-quarterly-3m",
                    cls: "plan-quarterly",
                    tag: bt("tagPopular"),
                    deviceScope: vipScope,
                    title: bt("planQuarterlyTitle"),
                    period: bt("planQuarterlyPeriod"),
                    desc: bt("planQuarterlyDesc"),
                    bullets: vipPassBullets,
                    owned: (vipActive && activeBase === "vip-quarterly-3m") || tvVipLifeOwned,
                    disabled: (vipActive && activeBase === "vip-quarterly-3m") || tvVipLifeOwned,
                    manageOnly: unknownActiveSub,
                    cta: subCta((vipActive && activeBase === "vip-quarterly-3m") || tvVipLifeOwned)
                },
                {
                    key: "vip-yearly-12m",
                    productId: "marinext_vip_pass",
                    productType: "subs",
                    basePlanId: "vip-yearly-12m",
                    cls: "plan-yearly",
                    tag: bt("tagBestValue"),
                    deviceScope: vipScope,
                    title: bt("planYearlyTitle"),
                    period: bt("planYearlyPeriod"),
                    desc: bt("planYearlyDesc"),
                    bullets: vipPassBullets,
                    owned: (vipActive && activeBase === "vip-yearly-12m") || tvVipLifeOwned,
                    disabled: (vipActive && activeBase === "vip-yearly-12m") || tvVipLifeOwned,
                    manageOnly: unknownActiveSub,
                    cta: subCta((vipActive && activeBase === "vip-yearly-12m") || tvVipLifeOwned)
                }
            ];

            const starterOwned = Boolean(this.billingEntitlements && this.billingEntitlements.starterPackOwned);
            const starterActive = this.hasStarterAdFreeActive();
            const starterDaysLeft = this.getStarterAdFreeDaysLeft();
            const bCfg = window.MARINEXT_BILLING_CONFIG || {};
            const starterVars = {
                coins: Number(bCfg.starterPackCoins) || 0,
                emeralds: Number(bCfg.starterPackEmeralds) || 500,
                crystals: Number(bCfg.starterPackCrystals) || 0,
                days: Number(bCfg.starterPackAdFreeDays) || 7
            };
            const starterSkuReady = !this.isNativeAndroid() || !this.billingCatalog || !this.billingCatalog.ready
                || Boolean(this.billingCatalog.products && this.billingCatalog.products["marinext_starter_pack_7d"]);
            const showStarterCard = !isTv && !vipActive && !lifetimeOwned && starterSkuReady;

            const plans = isTv
                ? [
                    {
                        key: "marinext_tv_full_unlock",
                        productId: "marinext_tv_full_unlock",
                        productType: "inapp",
                        basePlanId: "",
                        cls: "plan-tv-full",
                        tag: bt("tvTagFullUnlock"),
                        deviceScope: mobTvScope,
                        title: bt("tvPlanFullTitle"),
                        period: bt("tvPlanFullPeriod"),
                        desc: bt("tvPlanFullDesc", tvVars),
                        bullets: bt("tvFullBullets", tvVars),
                        owned: tvFullOwned,
                        disabled: tvFullOwned,
                        cta: tvFullOwned ? bt("btnOwned") : bt("btnBuyOnce")
                    },
                    ...commonVipPlans,
                    {
                        key: "marinext_tv_vip_lifetime",
                        productId: "marinext_tv_vip_lifetime",
                        productType: "inapp",
                        basePlanId: "",
                        cls: "plan-tv-vip-life",
                        tag: bt("tvTagVipLifetime"),
                        deviceScope: vipScope,
                        title: bt("tvPlanVipLifetimeTitle"),
                        period: bt("tvPlanVipLifetimePeriod"),
                        desc: bt("tvPlanVipLifetimeDesc"),
                        bullets: bt("tvVipLifeBullets"),
                        owned: tvVipLifeOwned,
                        disabled: tvVipLifeOwned,
                        cta: tvVipLifeOwned
                            ? bt("btnOwned")
                            : (canUpgradeToVip ? (bt("btnUpgradeToVip") || bt("btnBuyOnce")) : bt("btnBuyOnce"))
                    }
                ]
                : [
                    ...(showStarterCard ? [{
                        key: "marinext_starter_pack_7d",
                        productId: "marinext_starter_pack_7d",
                        productType: "inapp",
                        basePlanId: "",
                        cls: "plan-starter",
                        tag: bt("tagStarterPack"),
                        deviceScope: bt("deviceScopeMobile") || "📱 Telefon • 📲 Tablet",
                        title: bt("planStarterTitle"),
                        period: bt("planStarterPeriod"),
                        desc: bt("planStarterDesc", starterVars),
                        bullets: bt("starterPackBullets", starterVars),
                        owned: starterOwned,
                        disabled: starterOwned,
                        cta: starterActive
                            ? bt("btnStarterActive", { days: starterDaysLeft })
                            : (starterOwned ? bt("btnOwned") : bt("btnBuyOnce"))
                    }] : []),
                    ...commonVipPlans,
                    {
                        key: "marinext_remove_ads_lifetime",
                        productId: "marinext_remove_ads_lifetime",
                        productType: "inapp",
                        basePlanId: "",
                        cls: "plan-lifetime",
                        tag: bt("tagNoSub"),
                        deviceScope: bt("deviceScopeMobTv") || "📱 Telefon • 📲 Tablet • 📺 TV",
                        title: bt("planLifetimeTitle"),
                        period: bt("planLifetimePeriod"),
                        desc: bt("planLifetimeDesc"),
                        bullets: bt("lifetimeNoAdsBullets", tvVars),
                        owned: lifetimeOwned,
                        disabled: lifetimeOwned,
                        cta: lifetimeOwned ? bt("btnOwned") : bt("btnBuyOnce")
                    }
                ];

            grid.innerHTML = "";
            plans.forEach((plan) => {
                const card = document.createElement("div");
                card.className = `vip-plan-card ${plan.cls} ${plan.owned ? "plan-owned" : ""}`;
                const priceText = this.getVipPriceDisplay(plan.key);
                const bulletsHtml = (Array.isArray(plan.bullets) && plan.bullets.length > 0)
                    ? `<ul class="vip-plan-bullets">${plan.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
                    : `<p class="vip-plan-desc">${plan.desc}</p>`;
                card.innerHTML = `
                    <div>
                        <div class="vip-card-badges">
                            <span class="vip-plan-tag">${plan.tag}</span>
                            ${plan.deviceScope ? `<span class="vip-device-scope">${plan.deviceScope}</span>` : ""}
                        </div>
                        <h3 class="vip-plan-title">${plan.title}</h3>
                        <div class="vip-plan-price-row">
                            <span class="vip-plan-price">${priceText}</span>
                            <span class="vip-plan-period">${plan.period}</span>
                        </div>
                        ${bulletsHtml}
                    </div>
                    <button type="button" class="vip-plan-cta" ${plan.disabled ? "disabled" : ""}>${plan.cta}</button>
                `;
                const btn = card.querySelector("button");
                if (btn && !plan.disabled) {
                    btn.addEventListener("click", () => {
                        if (plan.manageOnly) {
                            this.openPlaySubscriptionManager();
                            return;
                        }
                        this.startBillingPurchase(plan.productId, plan.productType, plan.basePlanId);
                    });
                }
                grid.appendChild(card);
            });
        }

        const legalEl = document.getElementById("vip-legal-note");
        if (legalEl) legalEl.textContent = (isTv ? bt("tvLegalNotice", tvVars) : bt("legalNoticeSubs")) || "";

        const setElTxt = (id, txt) => {
            const el = document.getElementById(id);
            if (el && txt) el.textContent = txt;
        };
        setElTxt("btn-vip-restore", bt("btnRestore"));
        setElTxt("btn-vip-manage-sub", bt("btnManageSub"));
        setElTxt("btn-vip-privacy", bt("btnPrivacy"));
        setElTxt("btn-vip-terms", bt("btnTerms"));

        const manageBtn = document.getElementById("btn-vip-manage-sub");
        if (manageBtn) {
            manageBtn.style.display = this.hasVipPass() || this.isNativeAndroid() ? "inline-flex" : "none";
        }
        if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
            window.MarinextTV.scheduleFocusSync(60);
        }
    }

    startBillingPurchase(productId, productType, basePlanId = "") {
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("purchase_initiated", {
                product_id: productId,
                base_plan: basePlanId || (productId === "marinext_starter_pack_7d" ? "starter_7d" : "lifetime")
            });
        }
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.launchBillingPurchase === "function") {
            try {
                this._billingFlowActive = true;
                if (this._billingFlowTimer) clearTimeout(this._billingFlowTimer);
                this._billingFlowTimer = setTimeout(() => {
                    this._billingFlowActive = false;
                    this._billingFlowTimer = null;
                }, 15000);
                window.MarinextCloudBridge.launchBillingPurchase(productId, productType, basePlanId || "");
                return;
            } catch (e) {
                this._billingFlowActive = false;
                if (this._billingFlowTimer) {
                    clearTimeout(this._billingFlowTimer);
                    this._billingFlowTimer = null;
                }
            }
        }
        const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastWebPreviewOnly"))
            || "ℹ️ Satın alma ve abonelik işlemleri Android cihazda Google Play Store üzerinden gerçekleştirilir.";
        this.showQuickToast(msg, "#00f2fe", 4200);
    }

    restoreBillingPurchases() {
        if (window.MarinextAnalytics) {
            window.MarinextAnalytics.logEvent("purchase_restored", { source: "vip_store" });
        }
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.queryBillingPurchases === "function") {
            try {
                window.MarinextCloudBridge.queryBillingPurchases(true);
                return;
            } catch (e) {}
        }
        const msg = (window.getMarinextBillingText && window.getMarinextBillingText(this.lang, "toastWebPreviewOnly"))
            || "ℹ️ Satın alma ve abonelik işlemleri Android cihazda Google Play Store üzerinden gerçekleştirilir.";
        this.showQuickToast(msg, "#00f2fe", 4200);
    }

    openPlaySubscriptionManager() {
        this._externalUiActive = true;
        if (this._externalUiTimer) clearTimeout(this._externalUiTimer);
        this._externalUiTimer = setTimeout(() => {
            this._externalUiActive = false;
            this._externalUiTimer = null;
        }, 10000);
        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.openSubscriptionManagement === "function") {
            try {
                window.MarinextCloudBridge.openSubscriptionManagement("marinext_vip_pass");
                return;
            } catch (e) {
                this._externalUiActive = false;
            }
        }
        this.openExternalUrlSafe("https://play.google.com/store/account/subscriptions?package=com.cgstudiohome.marinext2100");
    }

    start120HzEngine() {
        let midFrameTimer = null;
        let lastRenderTime = performance.now();

        const stepEngine = (now) => {
            if (!now) now = performance.now();
            if (this.state !== "playing") {
                this.update();
                this.draw(1);
                this.fpsFrames = 0;
                this.fpsLastCheck = now;
                this.accumulator = 0;
                this.lastTime = now;
                return;
            }

            let dt = now - this.lastTime;
            this.lastTime = now;
            const isLiteTvLoop = (this.isAndroidTvMode() || (this.perfConfig && this.perfConfig.tier === "lite")) && (this.targetFps !== 30);
            const maxDt = isLiteTvLoop ? 36 : 52;
            if (dt > maxDt) dt = maxDt;
            if (dt < 0) dt = 0;

            this.accumulator += dt;
            let steps = 0;
            const maxSteps = isLiteTvLoop ? 2 : 3;
            while (this.accumulator >= this.physicsStep && steps < maxSteps) {
                this.update();
                this.accumulator -= this.physicsStep;
                steps++;
            }
            if (steps >= maxSteps && this.accumulator >= this.physicsStep) {
                this.accumulator = this.physicsStep * 0.5;
            }

            const alpha = Math.min(1, Math.max(0, this.accumulator / this.physicsStep));
            this.draw(alpha);

            if (this._fpsWarmupUntil) {
                this.fpsFrames = 0;
                this.fpsLastCheck = now;
                if (now >= this._fpsWarmupUntil) {
                    this._fpsWarmupUntil = 0;
                }
                return;
            }

            this.fpsFrames++;
            const elapsed = now - this.fpsLastCheck;
            if ((elapsed > 1200 && this.fpsFrames <= 4) || (elapsed >= 500 && this.fpsFrames <= 1)) {
                this.fpsFrames = 0;
                this.fpsLastCheck = now;
            } else if (elapsed >= 500) {
                const measured = Math.max(1, Math.min(240, Math.round((this.fpsFrames * 1000) / elapsed)));
                this.currentFps = measured;
                this._measuredFps = measured;
                this.fpsFrames = 0;
                this.fpsLastCheck = now;

                const fpsLabelText = `⚡ ${measured} FPS`;
                if (this._lastHudFpsText !== fpsLabelText) {
                    this._lastHudFpsText = fpsLabelText;
                    const fpsEl = document.getElementById("hud-fps");
                    if (fpsEl) fpsEl.textContent = fpsLabelText;
                    const mapFpsEl = document.getElementById("map-fps");
                    if (mapFpsEl) mapFpsEl.textContent = fpsLabelText;
                }

                if (this.qualityMode === "auto" && this.perfConfig) {
                    const drsSteps = [1.5, 1.35, 1.25, 1.1, 1.0, 0.9, 0.8, 0.72, 0.65, 0.60];
                    const lowFpsThresh = this.isAndroidTvMode() ? 45 : 46;
                    if (measured < lowFpsThresh) {
                        this._perfLowSamples = (this._perfLowSamples || 0) + 1;
                        this._perfHighSamples = 0;
                        const neededLow = measured < 25 ? 2 : 3;
                        if (this._perfLowSamples >= neededLow && this.renderScale > this.perfConfig.minScale + 0.01) {
                            const nextDown = drsSteps.find((s) => s < this.renderScale - 0.01) || this.perfConfig.minScale;
                            this.renderScale = Math.max(this.perfConfig.minScale, nextDown);
                            this._perfLowSamples = 0;
                            this._perfTierLowSamples = 0;
                            this.resizeCanvas();
                        } else if (this.renderScale <= this.perfConfig.minScale + 0.02 && measured < 38 && this.autoPerfTier !== "lite") {
                            this._perfTierLowSamples = (this._perfTierLowSamples || 0) + 1;
                            if (this._perfTierLowSamples >= 3) {
                                this.autoPerfTier = this.autoPerfTier === "ultra" ? "balanced" : "lite";
                                this._perfTierLowSamples = 0;
                                this._perfLowSamples = 0;
                                this.clearGoldCoinSprites();
                                this.applyPerformanceProfile(false);
                                this.resizeCanvas();
                            }
                        }
                    } else if (measured >= 57) {
                        this._perfHighSamples = (this._perfHighSamples || 0) + 1;
                        this._perfLowSamples = 0;
                        this._perfTierLowSamples = 0;
                        const maxUpCap = Math.min(this.perfConfig.maxScale, this._lastBudgetRs || this.perfConfig.maxScale);
                        if (this._perfHighSamples >= 14 && this.renderScale < maxUpCap - 0.01) {
                            this.renderScale = Math.min(maxUpCap, Number((this.renderScale + 0.1).toFixed(2)));
                            this._perfHighSamples = 0;
                            this.resizeCanvas();
                        }
                    } else {
                        this._perfLowSamples = 0;
                        this._perfHighSamples = 0;
                        this._perfTierLowSamples = 0;
                    }
                }
            }
        };

        const rafLoop = (now) => {
            if (midFrameTimer !== null) {
                clearTimeout(midFrameTimer);
                midFrameTimer = null;
            }
            if (this.state !== "playing") {
                if (now - lastRenderTime >= 33) {
                    lastRenderTime = now;
                    stepEngine(now);
                }
                requestAnimationFrame(rafLoop);
                return;
            }

            const target = this.targetFps || "auto";
            const is60HzNative = this.isNativeAndroid() && this._hwProfile && this._hwProfile.refreshRateHz > 0 && this._hwProfile.refreshRateHz <= 65;
            const allowMidFrame = (target === 120) && !this.isAndroidTvMode() && Boolean(this.perfConfig && this.perfConfig.tier === "ultra") && !is60HzNative;

            if (target === 30) {
                if (now - lastRenderTime >= 31) {
                    lastRenderTime = now;
                    stepEngine(now);
                }
            } else if (!allowMidFrame) {
                lastRenderTime = now;
                stepEngine(now);
            } else {
                lastRenderTime = now;
                stepEngine(now);
                midFrameTimer = setTimeout(() => {
                    midFrameTimer = null;
                    if (this.state === "playing") {
                        stepEngine(performance.now());
                    }
                }, 8);
            }
            requestAnimationFrame(rafLoop);
        };
        requestAnimationFrame(rafLoop);
    }
}

window.addEventListener("DOMContentLoaded", () => {
    window.game = new Game();
});
