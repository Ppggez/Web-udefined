/* =========================================================================
   [ตั้งค่าช่องทางชำระเงินของร้านคุณตรงนี้]
   เปลี่ยนลิงก์ LINE OA, ชื่อบัญชี และเลขบัญชีให้เป็นของคุณได้เลยครับ
========================================================================= */
const PAYMENT_CONFIG = {
  lineOaUrl: 'https://line.me/R/ti/p/@udefined', // ตรงกับ LINE ในหน้าแรก (index.html)
  bankName: 'ธนาคารกสิกรไทย (KBANK)',
  accountName: 'บจก. ยูดีไฟน์ เอ็ดดูเคชั่น (UDEFINE)',
  accountNumber: '123-4-56789-0',
  promptPayId: '081-234-5678'
};

/* =========================================================================
   [ข้อมูล E-BOOK ทั้ง 4 เล่ม]
   - วิธีเปลี่ยนรูปปก: ใส่ path รูปใน coverImage เช่น 'images/gallery/python-1.jpg'
     (หากปล่อยเป็น '' ระบบจะแสดงปกกราฟิกที่ออกแบบไว้ให้โดยอัตโนมัติ)
   - วิธีใส่รูปหน้าตัวอย่าง PDF (2-4 หน้า):
     แปลงหน้า PDF ตัวอย่างเป็น .jpg แล้วใส่ path ลงใน array samplePages
     เช่น ['images/ebooks/ebook1-p1.jpg', 'images/ebooks/ebook1-p2.jpg', 'images/ebooks/ebook1-p3.jpg', 'images/ebooks/ebook1-p4.jpg']
     (หากปล่อยเป็น [] ระบบจะแสดงหน้าตัวอย่างจำลองที่อ่านได้จริงให้ดูก่อน)
========================================================================= */
const ebooks = [
  {
    id: 1,
    title: 'Python Coding สำหรับผู้เริ่มต้น',
    subtitle: 'Zero to Hero ฉบับค่าย UDEFINE',
    badge: 'ขายดีอันดับ 1 • ฉบับปรับปรุง 2026',
    category: 'Programming',
    level: 'มือใหม่ - ปานกลาง',
    pages: 168,
    rating: '4.9',
    reviewsCount: 128,
    price: 299,
    originalPrice: 590,
    discountText: 'ประหยัด 49%',
    accentFrom: '#0ea5e9',
    accentTo: '#1e3a8a',
    glowColor: 'rgba(14, 165, 233, 0.22)',
    coverImage: '', // ใส่เช่น 'images/gallery/python-1.jpg' ได้เลย
    samplePages: [], // ใส่เช่น ['images/ebooks/py-p1.jpg', 'images/ebooks/py-p2.jpg', 'images/ebooks/py-p3.jpg', 'images/ebooks/py-p4.jpg']
    description: 'ปูพื้นฐานการเขียนโปรแกรมภาษา Python ตั้งแต่ศูนย์จนสร้างโปรเจกต์จริงได้ พร้อมแบบฝึกหัดและซอร์สโค้ดครบทุกบท เหมาะสำหรับนักเรียนและผู้เริ่มต้นสายเทค',
    includes: [
      'ไฟล์ PDF สีทั้งเล่ม 168 หน้า ความละเอียดสูง',
      'ซอร์สโค้ดตัวอย่าง + โจทย์ฝึกหัด 40 ข้อพร้อมเฉลย',
      'มินิโปรเจกต์สร้างเกมและบอทช่วยงาน 3 โปรเจกต์'
    ],
    toc: [
      { chapter: 'บทที่ 1', title: 'รู้จัก Python และติดตั้งเครื่องมือให้พร้อมลุย', page: 'หน้า 1' },
      { chapter: 'บทที่ 2', title: 'ตัวแปร ชนิดข้อมูล และการรับค่าจากผู้ใช้', page: 'หน้า 22' },
      { chapter: 'บทที่ 3', title: 'เงื่อนไข if-else และลูป while / for แบบเข้าใจง่าย', page: 'หน้า 48' },
      { chapter: 'บทที่ 4', title: 'ฟังก์ชัน โครงสร้างข้อมูล List & Dictionary', page: 'หน้า 85' },
      { chapter: 'บทที่ 5', title: 'Workshop: สร้างโปรเจกต์ระบบจัดการข้อมูลและเกมทายคำ', page: 'หน้า 124' }
    ],
    sampleText: {
      introTitle: 'ทำไมต้องเริ่มเรียนเขียนโค้ดด้วย Python?',
      introBody: 'Python เป็นภาษาที่โครงสร้างอ่านง่ายใกล้เคียงภาษาอังกฤษมากที่สุด และถูกนำไปใช้จริงตั้งแต่การทำเว็บไซต์, วิเคราะห์ข้อมูล ไปจนถึงการสร้าง AI',
      codeSnippet: `# ตัวอย่างโปรแกรมคำนวณเกรดอัตโนมัติ\nscore = int(input("กรอกคะแนนของคุณ: "))\n\nif score >= 80:\n    print("ยินดีด้วย! คุณได้เกรด A")\nelif score >= 70:\n    print("ยอดเยี่ยม! คุณได้เกรด B")\nelse:\n    print("สู้ต่อไป ลองฝึกทำโจทย์เพิ่มนะ!")`
    },
    reviewQuote: '“อธิบายเข้าใจง่ายมากครับ อ่านจบเอาไปต่อยอดทำโครงงานคอมพิวเตอร์ที่โรงเรียนได้เลย” — น้องต้นกล้า ม.5'
  },
  {
    id: 2,
    title: 'Arduino & IoT ปฏิบัติการจริง',
    subtitle: 'ต่อวงจร + เขียนโค้ดคุมอุปกรณ์ผ่านมือถือ',
    badge: 'แนะนำสำหรับสายวิศวะ & แข่งขัน',
    category: 'Hardware & IoT',
    level: 'มือใหม่ - ปานกลาง',
    pages: 192,
    rating: '4.8',
    reviewsCount: 94,
    price: 349,
    originalPrice: 690,
    discountText: 'ประหยัด 49%',
    accentFrom: '#10b981',
    accentTo: '#064e3b',
    glowColor: 'rgba(16, 185, 129, 0.22)',
    coverImage: '', // ใส่เช่น 'images/camps/arduino/arduino-1.jpg' ได้เลย
    samplePages: [],
    description: 'คู่มือลงมือทำจริงตั้งแต่พื้นฐานไฟฟ้า การต่อบอร์ด Arduino & ESP32 อ่านค่าเซนเซอร์ ไปจนถึงการสั่งเปิด-ปิดอุปกรณ์ผ่านแอปมือถือแบบ Real-time',
    includes: [
      'ไฟล์ PDF ภาพสี 192 หน้า พร้อมไดอะแกรมต่อสายชัดเจน',
      'ไฟล์โค้ด Arduino IDE (.ino) ครบทุกแล็บ',
      'รายการอุปกรณ์และแหล่งซื้อสำหรับฝึกทำที่บ้าน'
    ],
    toc: [
      { chapter: 'บทที่ 1', title: 'พื้นฐานอิเล็กทรอนิกส์และการใช้งานบอร์ด Arduino / ESP32', page: 'หน้า 1' },
      { chapter: 'บทที่ 2', title: 'การควบคุม LED, ปุ่มกด และจอแสดงผล OLED', page: 'หน้า 34' },
      { chapter: 'บทที่ 3', title: 'การอ่านค่าเซนเซอร์อุณหภูมิ ความชื้น และอัลตราโซนิก', page: 'หน้า 72' },
      { chapter: 'บทที่ 4', title: 'เชื่อมต่อ Wi-Fi และสร้างแดชบอร์ด IoT บนมือถือ', page: 'หน้า 115' },
      { chapter: 'บทที่ 5', title: 'โปรเจกต์จริง: ระบบรดน้ำต้นไม้อัจฉริยะแจ้งเตือนผ่านแอป', page: 'หน้า 152' }
    ],
    sampleText: {
      introTitle: 'หลักการทำงานของ Digital Output บนบอร์ด Arduino',
      introBody: 'การสั่งงานขา Digital บนบอร์ด Arduino ใช้เพียง 2 คำสั่งหลักคือ pinMode() เพื่อกำหนดทิศทางสัญญาณ และ digitalWrite() เพื่อจ่ายไฟ HIGH (5V) หรือ LOW (0V)',
      codeSnippet: `// แล็บที่ 1: ไฟกระพริบอัจฉริยะ (Blink)\nconst int LED_PIN = 13;\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_PIN, HIGH); // เปิดไฟ\n  delay(1000);                 // รอ 1 วินาที\n  digitalWrite(LED_PIN, LOW);  // ปิดไฟ\n  delay(1000);\n}`
    },
    reviewQuote: '“ภาพวงจรสีสวยดูง่ายมาก ไม่เคยต่อบอร์ดมาก่อนก็ทำตามจนเปิดไฟผ่านมือถือได้จริง” — น้องพีท ม.4'
  },
  {
    id: 3,
    title: 'AI & Prompt Engineering สำหรับนักเรียน',
    subtitle: 'ใช้ AI ช่วยเรียน ทำพอร์ต และสร้างผลงานอย่างมือโปร',
    badge: 'มาแรง 2026 • อัปเดตเครื่องมือล่าสุด',
    category: 'AI & Future',
    level: 'ทุกคนอ่านได้',
    pages: 144,
    rating: '4.9',
    reviewsCount: 162,
    price: 259,
    originalPrice: 490,
    discountText: 'ประหยัด 47%',
    accentFrom: '#a855f7',
    accentTo: '#3b0764',
    glowColor: 'rgba(168, 85, 247, 0.24)',
    coverImage: '', // ใส่เช่น 'images/camps/ai-data/ai-1.jpg' ได้เลย
    samplePages: [],
    description: 'ปลดล็อกพลังของ Generative AI ให้เป็นผู้ช่วยส่วนตัวในการสรุปบทเรียน ฝึกภาษา วางแผนโครงงาน และสร้างสื่อพรีเซนต์อย่างมีจริยธรรมและได้ผลลัพธ์แม่นยำ',
    includes: [
      'ไฟล์ PDF สี 144 หน้า อ่านเพลินบน iPad และมือถือ',
      'คลังสูตร Prompt พร้อมใช้กว่า 100 เทมเพลต',
      'คู่มือเช็กความถูกต้องของข้อมูลและจริยธรรมการใช้ AI'
    ],
    toc: [
      { chapter: 'บทที่ 1', title: 'เข้าใจหลักคิดของ AI ยุคใหม่ ทำไมถามต่างกันคำตอบถึงต่างกัน', page: 'หน้า 1' },
      { chapter: 'บทที่ 2', title: 'โครงสร้างการเขียน Prompt แบบ 4 องค์ประกอบ (R-T-C-F)', page: 'หน้า 28' },
      { chapter: 'บทที่ 3', title: 'ใช้ AI ติวข้อสอบ สรุปชีท และวางโครงร่างโครงงานวิทย์', page: 'หน้า 60' },
      { chapter: 'บทที่ 4', title: 'สร้างภาพประกอบ สไลด์นำเสนอ และช่วยเช็กโค้ดเบื้องต้น', page: 'หน้า 94' },
      { chapter: 'บทที่ 5', title: 'Case Study: ปั้น Portfolio ยื่นมหาวิทยาลัยด้วยผู้ช่วย AI', page: 'หน้า 120' }
    ],
    sampleText: {
      introTitle: 'สูตรเขียน Prompt แบบ R-T-C-F ที่ได้คำตอบระดับโปร',
      introBody: 'แทนที่จะถามสั้นๆ ให้ระบุ 4 ส่วนเสมอ: Role (บทบาท), Task (งานที่ต้องการ), Context (บริบท/กลุ่มเป้าหมาย) และ Format (รูปแบบผลลัพธ์)',
      codeSnippet: `[ตัวอย่าง Prompt สำหรับติวสอบ]\nRole: คุณคือติวเตอร์ฟิสิกส์ ม.ปลาย ที่อธิบายเก่งและเข้าใจง่าย\nTask: ช่วยอธิบายกฎการเคลื่อนที่ของนิวตันทั้ง 3 ข้อ\nContext: ยกตัวอย่างจากกีฬาฟุตบอล เพื่อให้เห็นภาพชัดเจน\nFormat: สรุปเป็นตารางเปรียบเทียบ + โจทย์ทดสอบความเข้าใจ 3 ข้อ`
    },
    reviewQuote: '“เอาเทมเพลต Prompt ในเล่มไปช่วยจัดโครงสไลด์นำเสนอ อาจารย์ชมว่างานละเอียดขึ้นเยอะมาก” — น้องมายด์ ม.6'
  },
  {
    id: 4,
    title: 'ออกแบบและพิมพ์งาน 3D เบื้องต้น',
    subtitle: 'จากไอเดียในหัวสู่ชิ้นงานจริงด้วย 3D Printer',
    badge: 'ครบจบตั้งแต่ปั้นโมเดลถึงสั่งพิมพ์',
    category: '3D Design',
    level: 'มือใหม่เริ่มต้นได้ทันที',
    pages: 156,
    rating: '4.8',
    reviewsCount: 73,
    price: 279,
    originalPrice: 550,
    discountText: 'ประหยัด 49%',
    accentFrom: '#f97316',
    accentTo: '#7c2d12',
    glowColor: 'rgba(249, 115, 22, 0.24)',
    coverImage: '', // ใส่เช่น 'images/camps/3d-printing/cover.jpg' ได้เลย
    samplePages: [],
    description: 'เรียนรู้การออกแบบโมเดล 3 มิติด้วยโปรแกรมฟรี การตั้งค่า Slicer ให้พิมพ์เนียนไม่พัง พร้อมเทคนิคออกแบบชิ้นส่วนสำหรับโครงงานหุ่นยนต์และของใช้จริง',
    includes: [
      'ไฟล์ PDF สี 156 หน้า ภาพขั้นตอนทีละคลิก',
      'ไฟล์โมเดลต้นแบบ (.STL) 10 ชิ้นงานให้ฝึกปรับแต่ง',
      'ตารางแก้ปัญหาเครื่องพิมพ์ 3D ที่พบบ่อย (Troubleshooting)'
    ],
    toc: [
      { chapter: 'บทที่ 1', title: 'รู้จักโลกของการพิมพ์ 3 มิติ และชนิดของเส้นพลาสติก (PLA/PETG)', page: 'หน้า 1' },
      { chapter: 'บทที่ 2', title: 'เริ่มต้นปั้นโมเดล 3D ด้วย Tinkercad และ Fusion เบื้องต้น', page: 'หน้า 26' },
      { chapter: 'บทที่ 3', title: 'การออกแบบชิ้นส่วนที่มีขนาดเป๊ะสำหรับประกอบกับนอตและมอเตอร์', page: 'หน้า 64' },
      { chapter: 'บทที่ 4', title: 'ตั้งค่าโปรแกรม Slicer (Layer Height, Infill, Support)', page: 'หน้า 98' },
      { chapter: 'บทที่ 5', title: 'Workshop: ออกแบบเคสบอร์ด IoT และพวงกุญแจชื่อตัวเอง', page: 'หน้า 128' }
    ],
    sampleText: {
      introTitle: '3 ค่าสำคัญในโปรแกรม Slicer ที่มือใหม่ต้องรู้',
      introBody: 'ก่อนส่งไฟล์เข้าเครื่องพิมพ์ 3D การตั้งค่า Layer Height, Infill และ Support คือหัวใจสำคัญที่จะกำหนดทั้งความแข็งแรง ความสวยงาม และเวลาในการพิมพ์',
      codeSnippet: `• Layer Height: 0.20 mm (สมดุลระหว่างความเนียนและเวลา)\n• Infill Density: 15% - 20% แบบ Gyroid (แข็งแรง ประหยัดเส้น)\n• Wall Loops: 3 ชั้น (เพิ่มความทนทานให้ขอบชิ้นงาน)\n• Support: เปิดเฉพาะมุมที่ยื่นเกิน 45 องศา`
    },
    reviewQuote: '“ชอบบทตั้งค่า Slicer มากครับ ปกติพิมพ์แล้วฐานหลุดตลอด อ่านจบปรับตามแล้วพิมพ์ผ่านฉลุย” — น้องภูมิ ม.5'
  }
];

/* =========================================================================
   STATE MANAGEMENT
========================================================================= */
let currentHeroId = 1;
let activeCategory = 'all';
let readerBook = null;
let readerPage = 1; // 1-4 = หน้าตัวอย่างฟรี, 5 = หน้าเบลอติดล็อก
let readerZoom = 1;
let touchStartX = 0;

/* =========================================================================
   HELPER: สร้าง HTML ปกหนังสือ (รองรับทั้งรูปจริง และปกกราฟิกอัตโนมัติ)
========================================================================= */
function renderBookCoverHTML(book, size = 'card') {
  const isHero = size === 'hero';
  if (book.coverImage) {
    return `
      <img src="${book.coverImage}" alt="${book.title}"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        class="w-full h-full object-cover" />
      <div style="display:none; background: linear-gradient(145deg, ${book.accentFrom}, ${book.accentTo});"
        class="w-full h-full p-5 flex-col justify-between relative">
        ${getGeneratedCoverInner(book, isHero)}
      </div>
      <div class="book-spine-sheen absolute inset-0 pointer-events-none"></div>
    `;
  }
  return `
    <div style="background: linear-gradient(145deg, ${book.accentFrom} 0%, ${book.accentTo} 100%);"
      class="w-full h-full ${isHero ? 'p-6' : 'p-5'} flex flex-col justify-between relative overflow-hidden">
      ${getGeneratedCoverInner(book, isHero)}
      <div class="book-spine-sheen absolute inset-0 pointer-events-none"></div>
    </div>
  `;
}

function getGeneratedCoverInner(book, isHero) {
  return `
    <!-- ลวดลายกราฟิกพื้นหลังปก -->
    <div class="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-white/15 blur-xl pointer-events-none"></div>
    <div class="absolute -left-8 -bottom-10 w-40 h-40 rounded-full bg-black/30 blur-xl pointer-events-none"></div>
    <svg class="absolute right-3 bottom-16 w-24 h-24 text-white/10 pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="10 6"/>
      <polygon points="50,22 76,68 24,68" fill="currentColor"/>
    </svg>

    <!-- ด้านบนปก -->
    <div class="relative z-10 flex items-center justify-between">
      <span class="px-2.5 py-0.5 rounded bg-black/35 backdrop-blur-sm text-[10px] font-bold tracking-widest uppercase text-white/95 border border-white/15">
        UDEFINE E-BOOK
      </span>
      <span class="text-[10px] font-semibold text-white/80">PDF สี</span>
    </div>

    <!-- ชื่อเรื่องกลางปก -->
    <div class="relative z-10 my-auto py-3">
      <p class="text-[11px] font-semibold uppercase tracking-wider text-white/80 mb-1">${book.category}</p>
      <h3 class="font-display font-extrabold text-white leading-snug ${isHero ? 'text-2xl' : 'text-lg'} drop-shadow">
        ${book.title}
      </h3>
      <p class="text-white/80 ${isHero ? 'text-xs mt-2' : 'text-[11px] mt-1.5'} line-clamp-2">
        ${book.subtitle}
      </p>
    </div>

    <!-- ด้านล่างปก -->
    <div class="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-white/90">
      <span>${book.pages} หน้า</span>
      <span class="font-display font-bold">฿${book.price}</span>
    </div>
  `;
}

/* =========================================================================
   1. RENDER HERO SPOTLIGHT
========================================================================= */
function setHeroBook(bookId) {
  const book = ebooks.find(b => b.id === bookId) || ebooks[0];
  currentHeroId = book.id;

  document.getElementById('heroBadge').textContent = book.badge;
  document.getElementById('heroTitle').textContent = book.title;
  document.getElementById('heroDesc').textContent = book.description;
  document.getElementById('heroPages').textContent = `${book.pages} หน้า (PDF สีทั้งเล่ม)`;
  document.getElementById('heroRating').textContent = `${book.rating} (${book.reviewsCount} รีวิว)`;
  document.getElementById('heroCategory').textContent = book.category;
  document.getElementById('heroPrice').textContent = `฿${book.price}`;
  document.getElementById('heroOriginalPrice').textContent = `฿${book.originalPrice}`;
  document.getElementById('heroDiscount').textContent = book.discountText;

  document.getElementById('heroBgGlow').style.background =
    `radial-gradient(circle at 75% 35%, ${book.glowColor}, transparent 52%), radial-gradient(circle at 20% 20%, rgba(229, 9, 20, 0.16), transparent 45%), linear-gradient(180deg, #0f1014 0%, #14161e 65%, #0f1014 100%)`;

  document.getElementById('heroBookCover').innerHTML = renderBookCoverHTML(book, 'hero');

  document.getElementById('heroPreviewBtn').onclick = () => openSampleReader(book.id);
  document.getElementById('heroDetailBtn').onclick = () => openDetailModal(book.id);

  renderHeroSwitcherDots();
}

function renderHeroSwitcherDots() {
  const container = document.getElementById('heroSwitcherDots');
  container.innerHTML = ebooks.map((book, idx) => {
    const isActive = book.id === currentHeroId;
    return `
      <button type="button" onclick="setHeroBook(${book.id})" title="${book.title}"
        class="h-2.5 rounded-full transition-all duration-300 ${isActive ? 'w-8 bg-netflix-red' : 'w-2.5 bg-white/25 hover:bg-white/50'}">
      </button>
    `;
  }).join('');
}

/* =========================================================================
   2. RENDER E-BOOK GRID (4 เล่มสไตล์ Netflix)
========================================================================= */
function renderEbookGrid() {
  const grid = document.getElementById('ebookGrid');
  const filtered = activeCategory === 'all'
    ? ebooks
    : ebooks.filter(b => b.category === activeCategory);

  grid.innerHTML = filtered.map((book) => `
    <article class="netflix-card group snap-center shrink-0 w-[76vw] sm:w-[46vw] md:w-auto bg-netflix-card rounded-2xl overflow-hidden border border-white/10 hover:border-netflix-red/50 flex flex-col">
      <!-- ปกหนังสือ (คลิกอ่านตัวอย่างได้ทันที) -->
      <div onclick="openSampleReader(${book.id})" class="relative aspect-[3/4] overflow-hidden cursor-pointer">
        ${renderBookCoverHTML(book, 'card')}

        <!-- ป้ายมุมซ้ายบน -->
        <div class="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[11px] font-semibold text-white border border-white/10">
          ${book.category}
        </div>

        <!-- โอเวอร์เลย์ตอน Hover แบบ Netflix -->
        <div class="absolute inset-0 z-20 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2.5 p-4 text-center">
          <span class="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
            <svg class="w-6 h-6 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="font-display font-bold text-sm text-white">อ่านตัวอย่างฟรี 4 หน้า</span>
        </div>
      </div>

      <!-- ข้อมูลใต้ปก -->
      <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between text-xs text-gray-400 mb-1.5">
            <span>${book.pages} หน้า • ${book.level}</span>
            <span class="text-tech-amber font-semibold">★ ${book.rating}</span>
          </div>
          <h3 onclick="setHeroBook(${book.id}); window.scrollTo({top: 0, behavior: 'smooth'});"
            class="font-display font-bold text-white text-base sm:text-lg leading-snug line-clamp-2 cursor-pointer hover:text-tech-cyan transition">
            ${book.title}
          </h3>
          <p class="text-xs text-gray-400 mt-1.5 line-clamp-2">${book.description}</p>
        </div>

        <div class="space-y-3 pt-2 border-t border-white/10">
          <!-- ราคา -->
          <div class="flex items-baseline justify-between">
            <div class="flex items-baseline gap-2">
              <span class="font-display font-extrabold text-xl text-white">฿${book.price}</span>
              <span class="text-xs text-gray-500 line-through">฿${book.originalPrice}</span>
            </div>
            <span class="text-[11px] font-semibold text-emerald-400">${book.discountText}</span>
          </div>

          <!-- ปุ่มลัด 3 ปุ่ม -->
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="openSampleReader(${book.id})"
              class="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition">
              อ่านตัวอย่าง
            </button>
            <button type="button" onclick="openPurchaseModal(${book.id})"
              class="py-2 px-3 rounded-xl bg-netflix-red hover:bg-netflix-redHover text-white text-xs font-bold transition shadow-md shadow-netflix-red/20">
              ซื้อเลย
            </button>
          </div>
          <button type="button" onclick="openDetailModal(${book.id})"
            class="w-full py-1.5 text-xs text-gray-400 hover:text-white transition text-center">
            ดูสารบัญและรายละเอียดเพิ่มเติม →
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

/* =========================================================================
   3. INTERACTIVE SAMPLE READER MODAL (4 หน้าฟรี + หน้า 5 เบลอติดล็อก)
========================================================================= */
function openSampleReader(bookId) {
  readerBook = ebooks.find(b => b.id === bookId);
  if (!readerBook) return;
  readerPage = 1;
  readerZoom = 1;
  updateZoomUI();

  document.getElementById('readerTitle').textContent = readerBook.title;
  openModal('readerModal');
  renderReaderPage();
}

function renderReaderPage() {
  if (!readerBook) return;
  const container = document.getElementById('readerPageContainer');
  const progressBar = document.getElementById('readerProgressBar');
  const indicator = document.getElementById('readerPageIndicator');
  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');

  const totalPreviewPages = 4; // อ่านฟรี 4 หน้า
  const maxPage = 5;           // หน้าที่ 5 คือหน้าเบลอติดล็อก

  prevBtn.disabled = readerPage <= 1;
  nextBtn.disabled = readerPage >= maxPage;

  progressBar.style.width = `${(readerPage / maxPage) * 100}%`;
  indicator.textContent = readerPage <= totalPreviewPages
    ? `หน้า ${readerPage} / ${totalPreviewPages} (ตัวอย่างฟรี)`
    : `หน้า 5 / ${readerBook.pages} (ล็อกฉบับเต็ม)`;

  // กรณีหน้าที่ 5: หน้าเบลอติดล็อก (Teaser Lock)
  if (readerPage === 5) {
    const remainingPages = readerBook.pages - totalPreviewPages;
    container.innerHTML = `
      <div class="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-white text-gray-900 shadow-2xl border border-white/10">
        <!-- เนื้อหาพื้นหลังที่ถูกเบลอ -->
        <div class="p-8 space-y-5 filter blur-[7px] select-none pointer-events-none opacity-80">
          <div class="h-6 w-2/3 bg-gray-800 rounded"></div>
          <div class="space-y-2.5">
            <div class="h-3.5 w-full bg-gray-400 rounded"></div>
            <div class="h-3.5 w-11/12 bg-gray-400 rounded"></div>
            <div class="h-3.5 w-5/6 bg-gray-400 rounded"></div>
          </div>
          <div class="p-5 rounded-lg bg-gray-900 text-emerald-400 font-mono text-xs leading-relaxed">
            // เนื้อหาWorkshop และซอร์สโค้ดฉบับเต็ม<br/>
            function unlockFullKnowledge() {<br/>
            &nbsp;&nbsp;return "UDEFINE E-Book Full Version";<br/>
            }
          </div>
          <div class="grid grid-cols-2 gap-4 pt-2">
            <div class="h-32 bg-gray-300 rounded-lg"></div>
            <div class="h-32 bg-gray-300 rounded-lg"></div>
          </div>
        </div>

        <!-- กล่องล็อกตรงกลาง -->
        <div class="absolute inset-0 bg-netflix-bg/75 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
          <div class="w-16 h-16 rounded-2xl bg-netflix-red/20 border border-netflix-red/40 text-netflix-red flex items-center justify-center mb-4 shadow-lg shadow-netflix-red/20">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
          </div>
          <span class="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-tech-cyan mb-2">
            จบส่วนทดลองอ่านฟรี 4 หน้าแล้ว
          </span>
          <h4 class="font-display font-bold text-xl sm:text-2xl text-white">
            อ่านต่ออีก ${remainingPages} หน้าในฉบับเต็ม
          </h4>
          <p class="text-sm text-gray-300 mt-2 max-w-sm">
            รับไฟล์ PDF สีคมชัดครบทุกบท พร้อมซอร์สโค้ดและไฟล์ประกอบการเรียนทันที
          </p>
          <div class="flex items-baseline gap-2 mt-4 mb-5">
            <span class="font-display font-extrabold text-3xl text-white">฿${readerBook.price}</span>
            <span class="text-sm text-gray-400 line-through">฿${readerBook.originalPrice}</span>
          </div>
          <button type="button" onclick="openPurchaseFromReader()"
            class="px-7 py-3.5 rounded-xl bg-netflix-red hover:bg-netflix-redHover text-white font-display font-bold text-sm sm:text-base shadow-xl shadow-netflix-red/30 transition active:scale-95">
            ปลดล็อก &amp; สั่งซื้อฉบับเต็ม
          </button>
        </div>
      </div>
    `;
    return;
  }

  // หากผู้ใช้ใส่รูปภาพหน้าตัวอย่างจริงไว้ใน samplePages[] ให้แสดงรูปนั้นเลย
  const customImage = readerBook.samplePages && readerBook.samplePages[readerPage - 1];
  if (customImage) {
    container.innerHTML = `
      <div class="relative rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-white">
        <img src="${customImage}" alt="ตัวอย่างหน้า ${readerPage}" class="w-full h-auto block" />
        <div class="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/60 text-[11px] text-white font-medium">
          SAMPLE • หน้า ${readerPage}
        </div>
      </div>
    `;
    return;
  }

  // หากยังไม่ได้ใส่รูป JPG: แสดงหน้าหนังสือตัวอย่างจำลองที่สวยงามและอ่านได้จริง
  if (readerPage === 1) {
    // หน้า 1: หน้าปก
    container.innerHTML = `
      <div class="aspect-[3/4] w-full rounded-xl overflow-hidden shadow-2xl border border-white/15">
        ${renderBookCoverHTML(readerBook, 'hero')}
      </div>
    `;
  } else if (readerPage === 2) {
    // หน้า 2: สารบัญ
    container.innerHTML = `
      <div class="aspect-[3/4] w-full rounded-xl bg-[#fafafa] text-gray-900 p-6 sm:p-10 shadow-2xl flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between border-b-2 border-gray-900 pb-3 mb-6">
            <span class="font-display font-extrabold text-xl sm:text-2xl">สารบัญ (Table of Contents)</span>
            <span class="text-xs font-bold text-netflix-red">UDEFINE</span>
          </div>
          <div class="space-y-4">
            ${readerBook.toc.map(item => `
              <div class="flex items-baseline justify-between gap-3 border-b border-dashed border-gray-300 pb-2.5">
                <div>
                  <span class="text-xs font-bold text-netflix-red mr-2">${item.chapter}</span>
                  <span class="text-sm sm:text-base font-medium text-gray-800">${item.title}</span>
                </div>
                <span class="text-xs font-mono text-gray-500 shrink-0">${item.page}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="text-xs text-gray-400 flex justify-between pt-4 border-t border-gray-200">
          <span>${readerBook.title}</span>
          <span>หน้า 2 (ตัวอย่าง)</span>
        </div>
      </div>
    `;
  } else if (readerPage === 3) {
    // หน้า 3: เนื้อหาตัวอย่างบทที่ 1
    container.innerHTML = `
      <div class="aspect-[3/4] w-full rounded-xl bg-[#fafafa] text-gray-900 p-6 sm:p-10 shadow-2xl flex flex-col justify-between">
        <div class="space-y-5">
          <span class="inline-block px-3 py-1 rounded bg-gray-900 text-white text-xs font-bold">บทที่ 1 • เนื้อหาตัวอย่าง</span>
          <h4 class="font-display font-bold text-xl sm:text-2xl text-gray-900 leading-snug">
            ${readerBook.sampleText.introTitle}
          </h4>
          <p class="text-sm sm:text-base text-gray-700 leading-relaxed">
            ${readerBook.sampleText.introBody}
          </p>
          <div class="p-4 rounded-xl bg-blue-50 border-l-4 border-blue-600 text-xs sm:text-sm text-blue-900">
            <strong>เคล็ดลับจากพี่เลี้ยงค่าย UDEFINE:</strong> การเรียนรู้ที่ได้ผลดีที่สุดคือการลงมือพิมพ์ตามทีละบรรทัดและลองปรับเปลี่ยนค่าต่างๆ ด้วยตัวเอง
          </div>
          <p class="text-sm text-gray-600 leading-relaxed">
            ในเล่มนี้เราออกแบบเนื้อหาให้เป็นขั้นตอนแบบ Step-by-Step พร้อมภาพประกอบสีทั้งเล่ม เพื่อให้ผู้เรียนที่ไม่มีพื้นฐานมาก่อนสามารถทำตามได้จริงภายในวันเดียว
          </p>
        </div>
        <div class="text-xs text-gray-400 flex justify-between pt-4 border-t border-gray-200">
          <span>${readerBook.title}</span>
          <span>หน้า 3 (ตัวอย่าง)</span>
        </div>
      </div>
    `;
  } else if (readerPage === 4) {
    // หน้า 4: ตัวอย่างโค้ด / Workshop
    container.innerHTML = `
      <div class="aspect-[3/4] w-full rounded-xl bg-[#fafafa] text-gray-900 p-6 sm:p-10 shadow-2xl flex flex-col justify-between">
        <div class="space-y-4">
          <span class="inline-block px-3 py-1 rounded bg-netflix-red text-white text-xs font-bold">ตัวอย่าง Workshop ลงมือทำจริง</span>
          <h4 class="font-display font-bold text-lg sm:text-xl text-gray-900">
            ลองดูตัวอย่างโค้ดและคำสั่งจริงในเล่ม
          </h4>
          <pre class="p-4 sm:p-5 rounded-xl bg-[#111318] text-emerald-300 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed shadow-inner">${readerBook.sampleText.codeSnippet}</pre>
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">
            <strong>หมายเหตุ:</strong> กดปุ่ม <strong>"หน้าถัดไป"</strong> เพื่อดูรายละเอียดการปลดล็อกเนื้อหาฉบับเต็มอีก ${readerBook.pages - 4} หน้า
          </div>
        </div>
        <div class="text-xs text-gray-400 flex justify-between pt-4 border-t border-gray-200">
          <span>${readerBook.title}</span>
          <span>หน้า 4 (ตัวอย่างหน้าสุดท้าย)</span>
        </div>
      </div>
    `;
  }
}

function changeReaderPage(delta) {
  const next = readerPage + delta;
  if (next >= 1 && next <= 5) {
    readerPage = next;
    renderReaderPage();
    document.getElementById('readerViewport').scrollTop = 0;
  }
}

function updateZoomUI() {
  document.getElementById('readerPageContainer').style.transform = `scale(${readerZoom})`;
  document.getElementById('zoomLevelText').textContent = `${Math.round(readerZoom * 100)}%`;
}

function openPurchaseFromReader() {
  const id = readerBook ? readerBook.id : currentHeroId;
  closeModal('readerModal');
  openPurchaseModal(id);
}

/* =========================================================================
   4. BOOK DETAIL & TOC MODAL
========================================================================= */
function openDetailModal(bookId) {
  const book = ebooks.find(b => b.id === bookId);
  if (!book) return;

  document.getElementById('detailModalBody').innerHTML = `
    <div class="flex flex-col sm:flex-row gap-6">
      <div class="w-40 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden shrink-0 mx-auto sm:mx-0 shadow-xl border border-white/10">
        ${renderBookCoverHTML(book, 'card')}
      </div>
      <div class="flex-1 space-y-3">
        <span class="inline-block px-2.5 py-0.5 rounded bg-netflix-red/20 text-rose-300 text-xs font-semibold">${book.badge}</span>
        <h4 class="font-display font-bold text-2xl text-white">${book.title}</h4>
        <p class="text-sm text-gray-300 leading-relaxed">${book.description}</p>
        <div class="flex items-baseline gap-3 pt-1">
          <span class="font-display font-extrabold text-2xl text-white">฿${book.price}</span>
          <span class="text-sm text-gray-500 line-through">฿${book.originalPrice}</span>
          <span class="text-xs font-bold text-emerald-400">${book.discountText}</span>
        </div>
        <div class="flex flex-wrap gap-2.5 pt-2">
          <button type="button" onclick="closeModal('detailModal'); openSampleReader(${book.id});"
            class="px-5 py-2.5 rounded-xl bg-white hover:bg-gray-200 text-black font-display font-bold text-sm transition">
            อ่านตัวอย่างฟรี 4 หน้า
          </button>
          <button type="button" onclick="closeModal('detailModal'); openPurchaseModal(${book.id});"
            class="px-5 py-2.5 rounded-xl bg-netflix-red hover:bg-netflix-redHover text-white font-display font-bold text-sm transition">
            สั่งซื้อฉบับเต็ม
          </button>
        </div>
      </div>
    </div>

    <!-- สิ่งที่จะได้รับ -->
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h5 class="font-display font-semibold text-white text-sm mb-2.5">สิ่งที่จะได้รับเมื่อสั่งซื้อ</h5>
      <ul class="space-y-2 text-sm text-gray-300">
        ${book.includes.map(item => `
          <li class="flex items-start gap-2">
            <svg class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <!-- สารบัญ -->
    <div>
      <h5 class="font-display font-semibold text-white text-base mb-3">สารบัญทั้งหมด (${book.pages} หน้า)</h5>
      <div class="space-y-2">
        ${book.toc.map(item => `
          <div class="p-3.5 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between gap-3">
            <div>
              <span class="text-xs font-bold text-tech-cyan mr-2">${item.chapter}</span>
              <span class="text-sm text-gray-200">${item.title}</span>
            </div>
            <span class="text-xs font-mono text-gray-500 shrink-0">${item.page}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- รีวิว -->
    <div class="p-4 rounded-xl bg-tech-amber/10 border border-tech-amber/20 text-sm text-amber-100 italic">
      ${book.reviewQuote}
    </div>
  `;

  openModal('detailModal');
}

/* =========================================================================
   5. PURCHASE MODAL (สั่งซื้อ + QR PromptPay + คัดลอกเลขบัญชี)
========================================================================= */
function openPurchaseModal(bookId) {
  const book = ebooks.find(b => b.id === bookId);
  if (!book) return;

  document.getElementById('purchaseModalBody').innerHTML = `
    <!-- สรุปเล่มที่เลือก -->
    <div class="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-4">
      <div>
        <p class="text-xs text-gray-400">E-Book ที่เลือก</p>
        <h4 class="font-display font-bold text-white text-base mt-0.5">${book.title}</h4>
        <p class="text-xs text-tech-cyan mt-0.5">${book.pages} หน้า • PDF + ไฟล์ประกอบ</p>
      </div>
      <div class="text-right shrink-0">
        <span class="font-display font-extrabold text-2xl text-white">฿${book.price}</span>
        <p class="text-xs text-gray-500 line-through">฿${book.originalPrice}</p>
      </div>
    </div>

    <!-- โซน QR PromptPay จำลอง -->
    <div class="p-5 rounded-xl bg-white text-gray-900 text-center space-y-3">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900 text-white text-xs font-bold">
        Thai QR Payment • PromptPay
      </div>
      <!-- QR Code SVG จำลอง (สามารถเปลี่ยนเป็น <img src="images/qr-promptpay.jpg"> ของจริงได้) -->
      <div class="w-44 h-44 mx-auto p-2 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center">
        <svg viewBox="0 0 100 100" class="w-full h-full text-gray-900" fill="currentColor">
          <rect x="6" y="6" width="26" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
          <rect x="13" y="13" width="12" height="12" rx="1"/>
          <rect x="68" y="6" width="26" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
          <rect x="75" y="13" width="12" height="12" rx="1"/>
          <rect x="6" y="68" width="26" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
          <rect x="13" y="75" width="12" height="12" rx="1"/>
          <rect x="42" y="10" width="6" height="6"/><rect x="52" y="10" width="6" height="6"/>
          <rect x="42" y="22" width="16" height="6"/><rect x="10" y="42" width="16" height="6"/>
          <rect x="34" y="42" width="10" height="10"/><rect x="52" y="38" width="10" height="14"/>
          <rect x="70" y="42" width="22" height="6"/><rect x="10" y="54" width="8" height="8"/>
          <rect x="26" y="54" width="12" height="6"/><rect x="46" y="58" width="14" height="8"/>
          <rect x="68" y="56" width="8" height="14"/><rect x="82" y="56" width="10" height="10"/>
          <rect x="42" y="74" width="10" height="18"/><rect x="58" y="74" width="14" height="8"/>
          <rect x="78" y="74" width="14" height="18"/><rect x="58" y="86" width="12" height="6"/>
        </svg>
      </div>
      <p class="text-xs text-gray-600">สแกนจ่ายยอด <strong class="text-gray-900">฿${book.price}.00</strong> ผ่านแอปธนาคาร</p>
    </div>

    <!-- เลขบัญชี + ปุ่มคัดลอก -->
    <div class="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-3">
      <div class="text-xs sm:text-sm">
        <p class="text-gray-400">${PAYMENT_CONFIG.bankName}</p>
        <p class="font-mono font-bold text-white text-base tracking-wide">${PAYMENT_CONFIG.accountNumber}</p>
        <p class="text-gray-400 text-xs">${PAYMENT_CONFIG.accountName}</p>
      </div>
      <button type="button" onclick="copyToClipboard('${PAYMENT_CONFIG.accountNumber}')"
        class="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold shrink-0 transition">
        คัดลอกเลขบัญชี
      </button>
    </div>

    <!-- ปุ่มแจ้งสลิป -->
    <div class="space-y-2.5 pt-1">
      <a href="${PAYMENT_CONFIG.lineOaUrl}" target="_blank" rel="noopener noreferrer"
        class="w-full py-3.5 px-5 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition shadow-lg">
        ส่งสลิปและรับไฟล์ทันทีทาง LINE OA
      </a>
      <a href="register.html"
        class="w-full py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 text-gray-200 font-medium text-xs sm:text-sm flex items-center justify-center transition">
        หรือแจ้งชำระเงินผ่านหน้าแบบฟอร์มสมัครเข้าร่วม
      </a>
    </div>
  `;

  openModal('purchaseModal');
}

/* =========================================================================
   UTILITIES: เปิด/ปิด Modal, คัดลอกคลิปบอร์ด, Toast
========================================================================= */
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.add('hidden');
  el.classList.remove('flex');
  document.body.style.overflow = '';
}

function copyToClipboard(text) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast(`คัดลอกเลขบัญชี ${text} เรียบร้อยแล้ว`);
  } catch (err) {
    showToast('ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง');
  }
  document.body.removeChild(tempInput);
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 2800);
}

/* =========================================================================
   EVENT LISTENERS & INITIALIZATION
========================================================================= */
document.addEventListener('DOMContentLoaded', () => {
  // เรนเดอร์ Hero และ Grid เริ่มต้น
  setHeroBook(1);
  renderEbookGrid();

  // หมายเหตุ: เมนูมือถือของหน้านี้ใช้ระบบเดียวกับทุกหน้าใน js/main.js

  // ตัวกรองหมวดหมู่
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-netflix-red', 'text-white', 'font-semibold');
        b.classList.add('bg-white/5', 'text-gray-300', 'font-medium');
      });
      btn.classList.remove('bg-white/5', 'text-gray-300', 'font-medium');
      btn.classList.add('bg-netflix-red', 'text-white', 'font-semibold');
      activeCategory = btn.dataset.filter;
      renderEbookGrid();
    });
  });

  // ปุ่มควบคุมใน Reader
  document.getElementById('prevPageBtn').addEventListener('click', () => changeReaderPage(-1));
  document.getElementById('nextPageBtn').addEventListener('click', () => changeReaderPage(1));
  document.getElementById('zoomInBtn').addEventListener('click', () => {
    readerZoom = Math.min(1.5, +(readerZoom + 0.15).toFixed(2));
    updateZoomUI();
  });
  document.getElementById('zoomOutBtn').addEventListener('click', () => {
    readerZoom = Math.max(0.7, +(readerZoom - 0.15).toFixed(2));
    updateZoomUI();
  });

  // ปัดซ้าย-ขวาบนมือถือใน Reader
  const viewport = document.getElementById('readerViewport');
  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  viewport.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      changeReaderPage(diff > 0 ? 1 : -1);
    }
  }, { passive: true });

  // คีย์บอร์ด: ลูกศรซ้าย-ขวา และปุ่ม Esc ปิด Modal
  document.addEventListener('keydown', (e) => {
    const isReaderOpen = !document.getElementById('readerModal').classList.contains('hidden');
    if (e.key === 'Escape') {
      ['readerModal', 'detailModal', 'purchaseModal'].forEach(closeModal);
    } else if (isReaderOpen && e.key === 'ArrowRight') {
      changeReaderPage(1);
    } else if (isReaderOpen && e.key === 'ArrowLeft') {
      changeReaderPage(-1);
    }
  });

  // คลิกพื้นหลังดำเพื่อปิด Modal
  ['readerModal', 'detailModal', 'purchaseModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target.id === id) closeModal(id);
    });
  });
});
