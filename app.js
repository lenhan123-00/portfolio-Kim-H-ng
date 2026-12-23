(() => {
  const PROJECTS = [
    {
      id: 'cinema',
      cat: 'graphics',
      year: '2026',
      badge: { vi: '3D WebGL & SVG', en: '3D WebGL & SVG' },
      title: 'Cinema Seat View — Mô phỏng góc nhìn ghế rạp 2D/3D',
      summary: {
        vi: 'Chọn ghế trên sơ đồ để xem khoảng cách, góc nhìn và vị trí trong phòng. Dữ liệu gồm 5 cụm rạp, 26 phòng chiếu và 2.976 ghế.',
        en: 'Choose a seat on the map to inspect its distance, viewing angle, and position. Includes 5 cinema locations, 26 rooms, and 2,976 seats.'
      },
      metrics: ['5 cụm rạp · 26 phòng', '2.976 ghế mô phỏng', '3 góc camera 3D'],
      tech: ['React', 'Vite', 'WebGL / 3D Canvas', 'SVG', 'Firebase Hosting & Auth'],
      demo: 'https://cinema-seat-view.web.app/',
      kpis: [
        { val: '2,976', lbl: { vi: 'Ghế mô phỏng', en: 'Simulated seats' } },
        { val: '3 Modes', lbl: { vi: 'Seat / Top / Orbit', en: 'Seat / Top / Orbit' } },
        { val: '°FOV', lbl: { vi: 'Tính góc nhìn thực', en: 'Live FOV telemetry' } }
      ],
      pipeline: {
        vi: [
          '01 · Chọn cụm rạp & phòng chiếu (2D màn phẳng / 3D màn cong nhẹ) kèm thông số kích thước thực.',
          '02 · Tương tác bản đồ ghế SVG (zoom, hover tooltip, highlight vùng Sweet Spot).',
          '03 · Nội suy camera 3D WebGL tới đúng tầm mắt của ghế và điều chỉnh 3 mức ánh sáng.',
          '04 · Tính toán trực tiếp khoảng cách, độ cao sàn, góc ngước, góc xoay ngang và °FOV.'
        ],
        en: [
          '01 · Select cinema complex & 2D/3D room with real physical auditorium dimensions.',
          '02 · Interact with SVG seating chart (zoom, tooltips, sweet-spot zone highlights).',
          '03 · Interpolate WebGL 3D camera to exact seat eye-level with 3 lighting presets.',
          '04 · Compute live distance, floor elevation, yaw, tilt, and screen field-of-view (°FOV).'
        ]
      },
      svg: `<svg viewBox="0 0 320 140" width="100%" height="100%" fill="none">
        <path d="M50 26 Q160 12 270 26" stroke="#ff9a90" stroke-width="3" stroke-linecap="round"/>
        <text x="160" y="18" fill="#94a3b8" font-size="9" text-anchor="middle" font-family="JetBrains Mono">CURVED SCREEN · 12M</text>
        <polygon points="160,114 68,28 252,28" fill="rgba(255,154,144,0.10)" stroke="rgba(255,154,144,0.35)" stroke-dasharray="3 3"/>
        <g fill="#1e293b" stroke="#364763">
          <rect x="85" y="64" width="16" height="12" rx="3"/><rect x="107" y="64" width="16" height="12" rx="3"/>
          <rect x="129" y="64" width="16" height="12" rx="3"/><rect x="151" y="64" width="16" height="12" rx="3"/>
          <rect x="173" y="64" width="16" height="12" rx="3"/><rect x="195" y="64" width="16" height="12" rx="3"/>
          <rect x="217" y="64" width="16" height="12" rx="3"/>
          <rect x="85" y="84" width="16" height="12" rx="3"/><rect x="107" y="84" width="16" height="12" rx="3"/>
          <rect x="129" y="84" width="16" height="12" rx="3"/><rect x="151" y="84" width="16" height="12" rx="3"/>
          <rect x="173" y="84" width="16" height="12" rx="3"/><rect x="195" y="84" width="16" height="12" rx="3"/>
          <rect x="217" y="84" width="16" height="12" rx="3"/>
        </g>
        <rect x="151" y="106" width="18" height="14" rx="3" fill="#ef4b3e" stroke="#ef4b3e"/>
        <text x="160" y="134" fill="#ef4b3e" font-size="9" text-anchor="middle" font-family="JetBrains Mono">SEAT G8 · FOV 42° · DIST 11.4M</text>
      </svg>`
    },
    {
      id: 'mirafit',
      cat: 'ai',
      year: '2026',
      badge: { vi: 'AI & E-Commerce', en: 'AI & E-Commerce' },
      title: 'MIRA FIT — Thử đồ Avatar & AI Stylist',
      summary: {
        vi: 'Shop demo có phòng thử đồ trên ba avatar, bộ lọc sản phẩm và chatbot gợi ý phối đồ.',
        en: 'A fashion shop demo with a three-avatar try-on room, product filters, and a chatbot for outfit suggestions.'
      },
      metrics: ['120 ảnh thử đồ', 'Workers AI + Fallback', 'So sánh Trước / Sau'],
      tech: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Cloudflare Workers AI'],
      demo: 'https://mira-fit-chatbot.mirafit-demo-2026.workers.dev/trang-chu/TrangChu.html',
      kpis: [
        { val: '40 × 3', lbl: { vi: 'Sản phẩm × Avatar', en: 'Items × Avatars' } },
        { val: '< 4.5s', lbl: { vi: 'Timeout + Fallback', en: 'Timeout + Fallback' } },
        { val: '4 Views', lbl: { vi: 'Trước/Sau/So sánh', en: 'Before/After/Split' } }
      ],
      pipeline: {
        vi: [
          '01 · Người dùng chọn nhân vật đại diện theo vóc dáng (Linh, Vy, Mai) và lọc sản phẩm theo danh mục.',
          '02 · Preload thông minh giúp chuyển đổi tức thì giữa Trước, Sau khi thử đồ và So sánh song song.',
          '03 · Chatbot Stylist gửi catalog qua /api/chat tới Llama 3.1 8B trên Cloudflare Workers AI.',
          '04 · Cơ chế Local Smart Stylist tự động dự phòng khi mạng chậm hoặc hết hạn mức API.'
        ],
        en: [
          '01 · Pick body-type avatar personas (Linh, Vy, Mai) and filter 40 catalog items.',
          '02 · Smart image preloading powers instant Before / After / Side-by-Side switching.',
          '03 · AI Stylist queries /api/chat backed by Llama 3.1 8B on Cloudflare Workers AI.',
          '04 · Local Smart Stylist fallback ensures zero-downtime recommendations offline.'
        ]
      },
      svg: `<svg viewBox="0 0 320 140" width="100%" height="100%" fill="none">
        <rect x="24" y="20" width="76" height="100" rx="8" fill="#141b28" stroke="#364763"/>
        <text x="62" y="38" fill="#94a3b8" font-size="8.5" text-anchor="middle" font-family="JetBrains Mono">AVATAR</text>
        <circle cx="62" cy="60" r="12" stroke="#ef4b3e" stroke-width="1.5"/>
        <path d="M44 102 C44 84, 80 84, 80 102" stroke="#ef4b3e" stroke-width="1.5"/>
        <path d="M108 70 H138" stroke="#ff9a90" stroke-width="1.5" stroke-dasharray="3 3"/>
        <rect x="142" y="20" width="154" height="100" rx="8" fill="#141b28" stroke="#ff9a90"/>
        <text x="219" y="40" fill="#ff9a90" font-size="9" text-anchor="middle" font-family="JetBrains Mono">WORKERS AI · STYLIST</text>
        <rect x="154" y="50" width="130" height="16" rx="4" fill="#1a2334"/>
        <text x="160" y="61" fill="#f1f5f9" font-size="8" font-family="JetBrains Mono">"Đồ công sở dưới 500k?"</text>
        <rect x="154" y="74" width="130" height="34" rx="4" fill="rgba(184,243,107,0.12)" stroke="rgba(184,243,107,0.35)"/>
        <text x="160" y="88" fill="#ef4b3e" font-size="8" font-family="JetBrains Mono">→ Wrenna Dress · 355k</text>
        <text x="160" y="100" fill="#94a3b8" font-size="8" font-family="JetBrains Mono">→ Kaito Pants · 389k</text>
      </svg>`
    },
    {
      id: 'studyhub',
      cat: 'firebase',
      year: '2026',
      badge: { vi: 'Firebase & Productivity', en: 'Firebase & Productivity' },
      title: 'Sổ Tay Học Tập — Theo dõi điểm & GPA',
      summary: {
        vi: 'Theo dõi điểm, GPA và tiến độ môn học. Dữ liệu được lưu theo tài khoản Firebase.',
        en: 'Track grades, GPA, and course progress with account-based Firebase storage.'
      },
      metrics: ['Firebase Auth', 'Firestore Sync', 'Tính GPA tự động'],
      tech: ['JavaScript (ES6+)', 'HTML5 / CSS3', 'Firebase Auth', 'Cloud Firestore'],
      demo: 'https://so-tay-hoc-tap-b8146.web.app/',
      kpis: [
        { val: 'GPA', lbl: { vi: 'Tính điểm tự động', en: 'Auto GPA Engine' } },
        { val: 'Cloud', lbl: { vi: 'Đồng bộ Firestore', en: 'Firestore Sync' } },
        { val: 'Auth', lbl: { vi: 'Lưu theo tài khoản', en: 'Account Persistence' } }
      ],
      pipeline: {
        vi: [
          '01 · Đăng nhập tài khoản cá nhân qua Firebase Authentication.',
          '02 · Nhập điểm từng học phần và theo dõi tiến độ lộ trình môn học.',
          '03 · Tự động tính GPA tích lũy và lọc/tìm kiếm môn học nhanh.',
          '04 · Đồng bộ dữ liệu real-time lên Cloud Firestore & Firebase Hosting.'
        ],
        en: [
          '01 · Authenticate student accounts securely via Firebase Authentication.',
          '02 · Track course grades and curriculum progression.',
          '03 · Automatically calculate cumulative GPA with fast course search.',
          '04 · Sync user state in real time with Cloud Firestore.'
        ]
      },
      svg: `<svg viewBox="0 0 320 140" width="100%" height="100%" fill="none">
        <rect x="44" y="20" width="232" height="100" rx="8" fill="#141b28" stroke="#364763"/>
        <text x="60" y="42" fill="#ef4b3e" font-size="9.5" font-family="JetBrains Mono">GPA &amp; GRADE TRACKER</text>
        <rect x="60" y="54" width="200" height="9" rx="4" fill="#232e42"/>
        <rect x="60" y="54" width="164" height="9" rx="4" fill="#ff9a90"/>
        <rect x="60" y="72" width="200" height="9" rx="4" fill="#232e42"/>
        <rect x="60" y="72" width="132" height="9" rx="4" fill="#ef4b3e"/>
        <text x="60" y="104" fill="#94a3b8" font-size="8.5" font-family="JetBrains Mono">FIREBASE AUTH · CLOUD FIRESTORE</text>
      </svg>`
    },
    {
      id: 'planner',
      cat: 'firebase',
      year: '2026',
      badge: { vi: 'Firebase & Schedule', en: 'Firebase & Schedule' },
      title: 'IUH Planner — Quản lý lịch học & Việc cần làm',
      summary: {
        vi: 'Thời khóa biểu theo tuần, lịch trình cá nhân và việc cần làm trong cùng một chỗ. Có nhập nhanh lịch học IUH và đồng bộ Firebase khi đăng nhập.',
        en: 'A weekly timetable, personal schedule, and to-do list in one place, with quick IUH timetable entry and Firebase sync after sign-in.'
      },
      metrics: ['Import lịch IUH', 'Quản lý To-do', 'Firebase Hosting'],
      tech: ['JavaScript (ES6+)', 'HTML5 / CSS3', 'Firebase Auth', 'Cloud Firestore'],
      demo: 'https://planner-d833b.web.app/',
      kpis: [
        { val: 'IUH', lbl: { vi: 'Nhập lịch học nhanh', en: 'Timetable Import' } },
        { val: 'Tasks', lbl: { vi: 'Quản lý lịch & việc', en: 'Schedule & Tasks' } },
        { val: 'Sync', lbl: { vi: 'Lưu trữ Firebase', en: 'Firebase Sync' } }
      ],
      pipeline: {
        vi: [
          '01 · Nhập dữ liệu lịch học IUH hoặc thêm lịch trình cá nhân trực tiếp.',
          '02 · Chỉnh sửa thông tin môn học, phòng học và khung giờ học.',
          '03 · Theo dõi danh sách việc cần làm (To-do) theo ngày và tuần.',
          '04 · Lưu trữ đồng bộ trên Firebase và triển khai tại planner-d833b.web.app.'
        ],
        en: [
          '01 · Import IUH course timetables or create custom schedule entries.',
          '02 · Edit subject metadata, classrooms, and time slots.',
          '03 · Track daily and weekly to-do tasks alongside class schedules.',
          '04 · Persist data in Firebase and deploy to Firebase Hosting.'
        ]
      },
      svg: `<svg viewBox="0 0 320 140" width="100%" height="100%" fill="none">
        <rect x="44" y="20" width="232" height="100" rx="8" fill="#141b28" stroke="#ff9a90"/>
        <text x="60" y="42" fill="#ff9a90" font-size="9.5" font-family="JetBrains Mono">IUH TIMETABLE &amp; PLANNER</text>
        <rect x="60" y="54" width="60" height="24" rx="4" fill="#1a2334" stroke="#364763"/>
        <rect x="128" y="54" width="60" height="24" rx="4" fill="rgba(255,154,144,0.14)" stroke="#ff9a90"/>
        <rect x="196" y="54" width="64" height="24" rx="4" fill="#1a2334" stroke="#364763"/>
        <rect x="60" y="86" width="200" height="20" rx="4" fill="rgba(184,243,107,0.12)" stroke="rgba(184,243,107,0.35)"/>
        <text x="70" y="99" fill="#ef4b3e" font-size="8.5" font-family="JetBrains Mono">IMPORT LỊCH IUH · TASK LIST</text>
      </svg>`
    },
    {
      id: 'namky',
      cat: 'firebase',
      year: '2026',
      badge: { vi: 'PWA & Bilingual', en: 'PWA & Bilingual' },
      title: 'Nam Kỳ Memories — Atlas Văn Hóa Song Ngữ',
      summary: {
        vi: 'Bản đồ khám phá địa điểm văn hóa Nam Kỳ, có lọc theo khu vực và chủ đề, nội dung Việt–Anh và hỗ trợ cài PWA.',
        en: 'A Southern Vietnam cultural atlas with region and topic filters, Vietnamese and English content, and PWA installation.'
      },
      metrics: ['Song ngữ VI / EN', 'Cài đặt PWA Offline', 'Lọc khu vực & chủ đề'],
      tech: ['HTML5', 'Tailwind CSS', 'JavaScript', 'PWA', 'Netlify'],
      demo: 'https://leafy-cranachan-43d0c6.netlify.app/',
      kpis: [
        { val: 'VI / EN', lbl: { vi: 'Chuyển đổi tức thì', en: 'Instant Bilingual' } },
        { val: 'PWA', lbl: { vi: 'Hoạt động offline', en: 'Offline Ready' } },
        { val: 'Atlas', lbl: { vi: 'Lọc đa chủ đề', en: 'Multi-tag Filter' } }
      ],
      pipeline: {
        vi: [
          '01 · Cấu trúc dữ liệu địa điểm văn hóa theo tỉnh thành, chủ đề và tọa độ gợi ý.',
          '02 · Lọc nhanh địa điểm và xem chi tiết lịch sử – cẩm nang khám phá.',
          '03 · Chuyển đổi ngôn ngữ Việt–Anh mượt mà trên cùng một giao diện.',
          '04 · Đăng ký Service Worker & Manifest để cài đặt như ứng dụng di động (PWA).'
        ],
        en: [
          '01 · Structured regional heritage dataset across Southern Vietnam provinces.',
          '02 · Interactive multi-tag filtering with detailed historical location cards.',
          '03 · Seamless Vietnamese–English language switching across all views.',
          '04 · Configured Web Manifest & Service Worker for installable PWA offline access.'
        ]
      },
      svg: `<svg viewBox="0 0 320 140" width="100%" height="100%" fill="none">
        <circle cx="96" cy="70" r="44" stroke="#364763" stroke-dasharray="4 4"/>
        <circle cx="96" cy="70" r="24" stroke="#ff9a90" stroke-width="1.5"/>
        <circle cx="96" cy="54" r="5" fill="#ef4b3e"/>
        <circle cx="112" cy="78" r="4" fill="#ff9a90"/>
        <circle cx="78" cy="82" r="4" fill="#ef4b3e"/>
        <rect x="164" y="28" width="130" height="84" rx="8" fill="#141b28" stroke="#364763"/>
        <text x="176" y="48" fill="#ef4b3e" font-size="9" font-family="JetBrains Mono">PWA · VI / EN ATLAS</text>
        <rect x="176" y="58" width="106" height="16" rx="4" fill="#1a2334"/>
        <text x="182" y="69" fill="#f1f5f9" font-size="8" font-family="JetBrains Mono">Filter: Khu vực · Chủ đề</text>
        <rect x="176" y="82" width="106" height="16" rx="4" fill="rgba(255,154,144,0.12)"/>
        <text x="182" y="93" fill="#ff9a90" font-size="8" font-family="JetBrains Mono">Offline Cache Ready</text>
      </svg>`
    }
  ];

  const TRANSLATIONS = {
    vi: {
      navProjects: 'Dự án',
      navCraft: 'Nhiếp ảnh',
      navAbout: 'Kỹ năng & Vai trò',
      navContact: 'Liên hệ',
      navCv: 'Xem CV',
      statusPill: 'ĐANG TÌM THỰC TẬP · FRONTEND / WEB',
      heroIntro: 'Mình là Lê Thị Kim Hường.',
      heroTitle: 'Mình thích xây web<br><span class="hl">có ích mỗi ngày.</span>',
      heroDesc: 'Mình học Khoa học Dữ liệu ở IUH. Mình hay chọn một việc đang bất tiện rồi thử làm thành web app — như xếp lịch học hoặc xem góc ghế trong rạp.',
      ctaExplore: 'Xem dự án ↓',
      ctaCv: 'Mở CV ↗',
      heroEdu: 'Khoa học Dữ liệu · Đại học Công nghiệp TP.HCM (IUH)',
      stat1: '05 dự án đã deploy',
      stat2: 'Web · Firebase · Workers',
      stat3: 'IUH · Khoa học Dữ liệu',
      eyebrow1: '// 01 · SELECTED PROJECTS',
      sec1Title: 'Project đang chạy.',
      sec1Desc: 'Một số thứ mình đã làm, từ lịch học đến mô phỏng ghế rạp. Mở demo để xem trực tiếp.',
      eyebrow2: '// 03 · SỞ THÍCH CÁ NHÂN',
      sec2Title: 'Nhiếp ảnh &amp; Behance',
      sec2Desc: 'Ngoài thời gian học và code, mình thích chụp ảnh chân dung, phong cảnh và chỉnh màu cơ bản bằng Lightroom.',
      eyebrow3: '// 02 · KỸ NĂNG & MỨC ĐỘ PHÙ HỢP',
      sec3Title: 'Học bằng cách làm.',
      sec3Desc: 'Mình học Khoa học Dữ liệu ở IUH và tự làm web app để hiểu sâu hơn về giao diện, dữ liệu và cách đưa sản phẩm lên mạng.',
      contactEyebrow: '// 04 · KẾT NỐI',
      contactTitle: 'Mình đang tìm vị trí thực tập.',
      contactDesc: 'Mình quan tâm Frontend / Web. Nếu bạn muốn trao đổi về một vị trí phù hợp, mình rất sẵn lòng trò chuyện.'
    },
    en: {
      navProjects: 'Projects',
      navCraft: 'Photography',
      navAbout: 'Skills & Role Fit',
      navContact: 'Contact',
      navCv: 'Resume / CV',
      statusPill: 'LOOKING FOR AN INTERNSHIP · FRONTEND / WEB',
      heroIntro: 'Hi, I’m Lê Thị Kim Hường.',
      heroTitle: 'I like building web apps<br><span class="hl">for everyday use.</span>',
      heroDesc: 'I study Data Science at IUH. I like taking a small everyday annoyance and trying to make it easier with a web app — like planning classes or checking a cinema seat view.',
      ctaExplore: 'View projects ↓',
      ctaCv: 'Open CV ↗',
      heroEdu: 'Data Science · Industrial University of Ho Chi Minh City (IUH)',
      stat1: '05 projects shipped',
      stat2: 'Web · Firebase · Workers',
      stat3: 'IUH · Data Science',
      eyebrow1: '// 01 · SELECTED PROJECTS',
      sec1Title: 'Projects in the wild.',
      sec1Desc: 'A few things I’ve made, from class planning to a cinema seat simulator. Open a demo to take a look.',
      eyebrow2: '// 03 · HOBBY',
      sec2Title: 'Photography &amp; Behance',
      sec2Desc: 'Outside of coding, I enjoy portrait and landscape photography with basic Lightroom editing.',
      eyebrow3: '// 02 · SKILLS & ROLE FIT',
      sec3Title: 'Learning by building.',
      sec3Desc: 'I study Data Science at IUH and build web apps to get more practice with interfaces, data, and shipping.',
      contactEyebrow: '// 04 · CONNECT',
      contactTitle: 'I’m looking for an internship.',
      contactDesc: 'I’m interested in Frontend / Web roles. If you think there could be a fit, I’d be glad to talk.'
    }
  };

  let lang = 'vi';
  let filter = 'all';

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const items = (filter === 'all' ? [...PROJECTS] : PROJECTS.filter(p => p.cat === filter))
      .sort((a, b) => Number(b.id === 'planner') - Number(a.id === 'planner'));
    grid.innerHTML = items.map((p, idx) => `
      <article class="card ${idx === 0 ? 'featured' : ''}">
        <div class="card-diagram">${p.svg}</div>
        <div class="card-body">
          <div class="card-meta">
            <span class="badge mono">${p.badge[lang]}</span>
            <span class="mono" style="font-size:12px;color:var(--muted)">${p.year}</span>
          </div>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-summary">${p.summary[lang]}</p>
          <div class="metrics-row">
            ${p.metrics.map(m => `<span class="metric-chip mono">${m}</span>`).join('')}
          </div>
          <div class="tech-row">
            ${p.tech.map(t => `<span class="tech-tag mono">${t}</span>`).join('')}
          </div>
          <div class="card-actions">
            <button type="button" class="link-btn" data-case="${p.id}">${lang === 'vi' ? 'Xem kiến trúc →' : 'View architecture →'}</button>
            <a href="${p.demo}" target="_blank" rel="noopener" class="link-btn">Live Demo ↗</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  function applyLang() {
    const dict = TRANSLATIONS[lang];
    document.querySelectorAll('[data-t]').forEach(el => {
      if (dict[el.dataset.t]) el.innerHTML = dict[el.dataset.t];
    });
    document.getElementById('lang-toggle').textContent = lang === 'vi' ? 'EN' : 'VI';
    renderProjects();
    if (typeof applyRole === 'function') applyRole();
  }

  document.getElementById('lang-toggle').addEventListener('click', () => {
    lang = lang === 'vi' ? 'en' : 'vi';
    applyLang();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderProjects();
    });
  });

  // Case study modal
  const modal = document.getElementById('case-modal');
  const modalBody = document.getElementById('modal-body');
  document.getElementById('projects-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-case]');
    if (!btn) return;
    const p = PROJECTS.find(x => x.id === btn.dataset.case);
    if (!p) return;
    modalBody.innerHTML = `
      <span class="badge mono">${p.badge[lang]} · ${p.year}</span>
      <h2 style="font-size:24px;margin:10px 0 8px">${p.title}</h2>
      <p style="color:var(--muted);font-size:14.5px">${p.summary[lang]}</p>
      <div class="kpi-grid">
        ${p.kpis.map(k => `<div class="kpi-tile"><div class="kpi-val">${k.val}</div><div class="kpi-lbl">${k.lbl[lang]}</div></div>`).join('')}
      </div>
      <h3 class="mono" style="font-size:12px;color:var(--accent-teal);margin-top:14px">SYSTEM ARCHITECTURE &amp; FLOW</h3>
      <div class="pipe-list">
        ${p.pipeline[lang].map(s => `<div class="pipe-step"><span class="pipe-num mono">${s.slice(0,2)}</span><span>${s.slice(5)}</span></div>`).join('')}
      </div>
      <div style="margin-top:18px;display:flex;gap:12px;flex-wrap:wrap">
        <a href="${p.demo}" target="_blank" rel="noopener" class="cta-main">Mở Live Demo ↗</a>
        <a href="cv.html" class="cta-ghost">Xem trong CV</a>
      </div>
    `;
    modal.classList.add('open');
  });
  document.getElementById('modal-close').addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

  // Theme Toggle (Dark / Light)
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light');
    themeBtn.textContent = isLight ? '☾' : '☀';
  });

  // Recruiter Role Fit Switcher
  const ROLES = {
    frontend: {
      skills: ['html', 'js', 'react', 'tailwind', 'webgl', 'pwa'],
      pitch: {
        vi: 'Làm giao diện với React, Tailwind CSS, SVG và WebGL; quan tâm tới cách trang hoạt động trên các kích cỡ màn hình.',
        en: 'I build interfaces with React, Tailwind CSS, SVG, and WebGL, and pay attention to how they work across screen sizes.'
      }
    },
    fullstack: {
      skills: ['js', 'react', 'firebase', 'hosting', 'workers', 'sql', 'git'],
      pitch: {
        vi: 'Đã kết nối giao diện với Firebase Auth, Firestore và API trên Cloudflare Workers, rồi deploy các project lên hosting.',
        en: 'I have connected interfaces to Firebase Auth, Firestore, and Cloudflare Workers APIs, then deployed projects to hosting.'
      }
    },
    data: {
      skills: ['python', 'sql', 'workers', 'js', 'firebase', 'java'],
      pitch: {
        vi: 'Đang học Python, SQL và OOP trong ngành Khoa học Dữ liệu; đã thử tích hợp Workers AI vào một web app.',
        en: 'I am studying Python, SQL, and OOP in Data Science, and have integrated Workers AI into a web app.'
      }
    }
  };
  let activeRole = 'frontend';
  function applyRole() {
    const cfg = ROLES[activeRole];
    document.getElementById('role-pitch').textContent = cfg.pitch[lang];
    document.querySelectorAll('#toolkit-box .tool-pill').forEach(el => {
      el.classList.toggle('hl', cfg.skills.includes(el.dataset.skill));
    });
  }
  document.querySelectorAll('.role-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeRole = tab.dataset.role;
      document.querySelectorAll('.role-tab').forEach(t => t.classList.toggle('active', t === tab));
      applyRole();
    });
  });

  // Copy email
  const copyBtn = document.getElementById('copy-email');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('leh806749@gmail.com');
      copyBtn.textContent = lang === 'vi' ? '✓ Đã sao chép' : '✓ Copied';
      setTimeout(() => { copyBtn.textContent = '⧉ Copy'; }, 2000);
    } catch (_) {}
  });

  // Scroll progress & nav active
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100;
    document.getElementById('scroll-progress').style.width = `${pct}%`;
  }, { passive: true });

  applyLang();
  applyRole();
})();





