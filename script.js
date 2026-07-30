/* =========================================================
   TẤT CẢ NỘI DUNG CỦA BẠN NẰM Ở ĐÂY.
   Sửa các giá trị trong CONFIG bên dưới — bạn không cần
   đụng vào index.html hay style.css để cập nhật nội dung.
   Các chỗ có dấu [ ] là placeholder, hãy thay bằng thông tin thật.
   ========================================================= */

const CONFIG = {

  profile: {
    name: "Trần Thị Thanh Huế",
    tagline: "Song ngành Ngôn ngữ Nhật – Kinh tế Quốc tế, Đại học Ngoại Thương. Nhận dạy kèm Toán, Tiếng Anh, Ngữ Văn.",
    photo: "profile.jpg", // đặt ảnh của bạn vào cùng thư mục, đặt tên đúng "profile.jpg" (hoặc sửa tên file ở đây)
    birthday: "23/09/2003",
    phone: "0334473405",
    address: "Hà Đông, Hà Nội",
    school: "Đại học Ngoại Thương",
    major: "Ngôn ngữ Nhật (Tiếng Nhật Thương mại) – Kinh tế Quốc tế (song ngành)",
    gpa: "[Điền GPA nếu muốn hiển thị]",
    examScore: "26.5 điểm (Toán 8 • Văn 9.5 • Anh 9)",
    bioParagraphs: [
      "Xin chào Quý Phụ huynh và các em học sinh thân mến! Em là Trần Thị Thanh Huế, hiện đang là sinh viên song ngành tại Trường Đại học Ngoại Thương — một trong những trường đại học top đầu của Việt Nam. Chuyên ngành chính của em là Tiếng Nhật Thương Mại và chuyên ngành thứ hai là Kinh tế Quốc tế.",
      "Với xuất phát điểm là một học sinh chuyên cần, em đã đạt 26.5 điểm trong kỳ thi THPT Quốc gia (Toán 8, Văn 9.5, Anh 9). Điểm số này không chỉ phản ánh nền tảng kiến thức vững chắc mà còn cho thấy khả năng cân bằng và học đều các môn học — một lợi thế lớn khi em hướng dẫn lại cho các em học sinh.",
      "Với sự nhiệt huyết của tuổi trẻ, kiến thức vững vàng và phương pháp giảng dạy tận tâm, em tin rằng mình có thể đồng hành cùng các em học sinh để đạt được những kết quả học tập tốt nhất. Em rất mong nhận được sự tin tưởng và cơ hội được đồng hành cùng Quý phụ huynh và các em."
    ],
    highlights: [
      "Song ngành Ngôn ngữ Nhật – Kinh tế Quốc tế, ĐH Ngoại Thương",
      "26.5 điểm khối thi THPT Quốc gia",
      "Kinh nghiệm dạy kèm 1:1 nhiều môn",
      "Từng hỗ trợ tại TT Anh ngữ Dreamsky"
    ]
  },

  philosophy: [
    {
      title: "Hiểu bản chất, xây nền tảng",
      desc: "Thay vì học vẹt, em tập trung giúp học sinh hiểu rõ cốt lõi của vấn đề, từ đó mới có thể linh hoạt ứng biến với mọi dạng bài."
    },
    {
      title: "Cá nhân hoá lộ trình",
      desc: "Mỗi học sinh là một cá thể khác biệt. Em xây dựng một lộ trình học phù hợp với năng lực, tính cách và mục tiêu của từng em."
    },
    {
      title: "Truyền cảm hứng",
      desc: "Em mong muốn không chỉ giúp các em tiến bộ về điểm số mà còn khơi gợi niềm yêu thích với việc học, giúp các em chủ động và tự tin hơn."
    }
  ],

  stats: [
    { number: "4/4",     label: "Học sinh đạt trên 8 điểm Ngữ Văn kỳ thi THPT Quốc gia" },
    { number: "7.0→9.0", label: "Điểm Tiếng Anh của học sinh lớp 3 (trường Victory)" },
    { number: "+2",      label: "Điểm trung bình cải thiện sau 1–2 tháng (THCS)" },
    { number: "2 tuần",  label: "Ôn cấp tốc thi đỗ lớp Tài năng Anh ngữ (Victory)" }
  ],

  subjects: [
    {
      name: "Ngữ Văn",
      level: "Tiểu học • THCS • Ôn thi THPT Quốc gia (lớp 12)",
      desc: "Xây dựng luận điểm, kỹ năng phân tích đề, lập dàn ý chi tiết và sửa lỗi diễn đạt để có văn phong trôi chảy, mạch lạc."
    },
    {
      name: "Toán",
      level: "Tiểu học • THCS",
      desc: "Bám sát sách giáo khoa, lấp đầy lỗ hổng kiến thức, giúp học sinh nắm vững công thức và phương pháp giải bài tập cơ bản."
    },
    {
      name: "Tiếng Anh",
      level: "Tiểu học • THCS",
      desc: "Củng cố ngữ pháp, từ vựng, kỹ năng làm bài theo chương trình trên lớp; chú trọng phát âm và sự tự tin khi giao tiếp."
    }
  ],

  timeline: [
    {
      year: "Ngữ Văn",
      title: "Ôn thi THPT Quốc gia cho nhóm 4 học sinh lớp 12",
      desc: "Từ mức 5–6 điểm còn lúng túng lập luận, cả 4 bạn đều đạt trên 8 điểm Ngữ Văn trong kỳ thi THPT Quốc gia."
    },
    {
      year: "Tiếng Anh",
      title: "Ôn cấp tốc thi đầu vào lớp Tài năng Anh ngữ (trường Victory)",
      desc: "Học sinh tiền tiểu học từng trượt vòng 1, chưa nhận diện được mặt chữ — thi đỗ sau 2 tuần ôn luyện tập trung."
    },
    {
      year: "Tiếng Anh",
      title: "Kèm 1:1 học sinh lớp 3 (trường Quốc tế Victory)",
      desc: "Điểm số tăng từ 7.0 lên 9.0 nhờ bám sát chương trình trên lớp và luyện tập đều đặn."
    },
    {
      year: "Trung tâm Anh ngữ",
      title: "Hỗ trợ sửa phát âm tại Trung tâm Anh ngữ Dreamsky",
      desc: "Giúp học sinh chuẩn hoá ngữ âm và tự tin hơn khi nói tiếng Anh."
    }
  ],

  videos: [
    {
      title: "[Tên video 1 — ví dụ: Bí quyết lập dàn ý Văn nghị luận nhanh]",
      url: "https://www.youtube.com/",
      desc: "[Mô tả ngắn cho video.]"
    },
    {
      title: "[Tên video 2 — ví dụ: 3 lỗi ngữ pháp Tiếng Anh học sinh hay mắc]",
      url: "https://www.youtube.com/",
      desc: "[Mô tả ngắn cho video.]"
    },
    {
      title: "[Tên video 3]",
      url: "https://www.youtube.com/",
      desc: "[Mô tả ngắn cho video.]"
    }
  ],

  // Có thể để {before, after} là số (thang điểm 10) để hiện thanh tiến độ,
  // hoặc {beforeText, afterText} là chữ nếu không có điểm số cụ thể.
  hallOfFame: [
    {
      name: "Nhóm 4 học sinh lớp 12",
      tag: "Ngữ Văn — Ôn thi THPT Quốc gia",
      before: 5.5,
      after: 8.5,
      quote: "Từ lúng túng lập luận, cả 4 bạn đều cán mốc trên 8 điểm Ngữ Văn trong kỳ thi THPT Quốc gia."
    },
    {
      name: "Học sinh lớp 3, trường Quốc tế Victory",
      tag: "Tiếng Anh — Kèm 1:1",
      before: 7.0,
      after: 9.0,
      quote: "Kèm 1:1 sát chương trình trên lớp, điểm Tiếng Anh tăng rõ rệt chỉ sau một thời gian ngắn."
    },
    {
      name: "Học sinh tiền tiểu học",
      tag: "Tiếng Anh — Thi đầu vào Victory",
      beforeText: "Trượt vòng 1, chưa nhận diện mặt chữ",
      afterText: "Thi đỗ sau 2 tuần ôn luyện cấp tốc",
      quote: "Ôn luyện tập trung, đúng trọng tâm giúp em bứt tốc kịp kỳ thi đầu vào."
    },
    {
      name: "Học sinh Tiểu học & THCS",
      tag: "Toán & Tiếng Anh — Mất gốc",
      beforeText: "Mất gốc, điểm trung bình",
      afterText: "Tự tin hơn, điểm khá",
      quote: "Bám sát sách giáo khoa, lấp lỗ hổng kiến thức từng bước, không còn sợ môn học."
    }
  ],

  contact: [
    { label: "Email",  value: "tranthanhhue1810@gmail.com", href: "mailto:tranthanhhue1810@gmail.com" },
    { label: "Điện thoại", value: "0334 473 405", href: "tel:0334473405" },
    { label: "Zalo",   value: "0334 473 405", href: "https://zalo.me/0334473405" },
    { label: "Facebook", value: "[Link Facebook/Fanpage]", href: "#" }
  ]

};

/* =========================================================
   RENDER — không cần chỉnh sửa phần dưới đây.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

  // Hero
  document.getElementById("heroName").textContent = CONFIG.profile.name;
  document.getElementById("heroTagline").textContent = CONFIG.profile.tagline;
  document.getElementById("heroPhoto").src = CONFIG.profile.photo;
  document.getElementById("heroPhoto").alt = `Ảnh đại diện của ${CONFIG.profile.name}`;

  // Profile bio (nhiều đoạn)
  document.getElementById("profileBio").innerHTML =
    CONFIG.profile.bioParagraphs.map(p => `<p>${p}</p>`).join("");

  const factGrid = document.getElementById("factGrid");
  const facts = [
    ["Ngày sinh", CONFIG.profile.birthday],
    ["Trường", CONFIG.profile.school],
    ["Ngành học", CONFIG.profile.major],
    ["Điểm thi THPT QG", CONFIG.profile.examScore],
    ["GPA", CONFIG.profile.gpa],
    ["Số điện thoại", CONFIG.profile.phone],
    ["Khu vực", CONFIG.profile.address],
  ];
  factGrid.innerHTML = facts.map(([label, value]) => `
    <div><dt>${label}</dt><dd>${value}</dd></div>
  `).join("");

  const extraList = document.getElementById("extracurricularList");
  extraList.innerHTML = CONFIG.profile.highlights.map(item => `<li>${item}</li>`).join("");

  // Philosophy
  document.getElementById("philosophyList").innerHTML = CONFIG.philosophy.map(p => `
    <div class="subject-card reveal">
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
    </div>
  `).join("");

  // Stats
  document.getElementById("statRow").innerHTML = CONFIG.stats.map(s => `
    <div class="stat-card reveal">
      <div class="stat-number">${s.number}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join("");

  // Subjects
  document.getElementById("subjectList").innerHTML = CONFIG.subjects.map(s => `
    <div class="subject-card reveal">
      <h4>${s.name}</h4>
      <span class="subject-level">${s.level}</span>
      <p>${s.desc}</p>
    </div>
  `).join("");

  // Timeline / trải nghiệm nổi bật
  document.getElementById("timelineList").innerHTML = CONFIG.timeline.map(t => `
    <li class="reveal">
      <span class="timeline-year">${t.year}</span>
      <h4>${t.title}</h4>
      <p>${t.desc}</p>
    </li>
  `).join("");

  // Videos
  document.getElementById("videoGrid").innerHTML = CONFIG.videos.map(v => `
    <a class="video-card reveal" href="${v.url}" target="_blank" rel="noopener noreferrer">
      <div class="video-thumb"><div class="play"></div></div>
      <div class="video-body">
        <h4>${v.title}</h4>
        <p>${v.desc}</p>
      </div>
    </a>
  `).join("");

  // Hall of fame — hỗ trợ cả 2 kiểu: có số điểm (before/after) hoặc chỉ có mô tả (beforeText/afterText)
  document.getElementById("hofGrid").innerHTML = CONFIG.hallOfFame.map(h => {
    const hasScores = typeof h.before === "number" && typeof h.after === "number";
    const scoresBlock = hasScores
      ? `
        <div class="hof-scores">
          <span class="before">${h.before.toFixed(1)}</span>
          <span>→</span>
          <span class="after">${h.after.toFixed(1)}</span>
        </div>
        <div class="hof-bar"><div class="hof-bar-fill" style="width:${Math.min(100, Math.round((h.after / 10) * 100))}%"></div></div>
      `
      : `
        <div class="hof-scores hof-scores-text">
          <span class="before">${h.beforeText}</span>
          <span>→</span>
          <span class="after">${h.afterText}</span>
        </div>
      `;
    return `
      <div class="hof-card reveal">
        <p class="hof-name">${h.name}</p>
        <span class="hof-tag">${h.tag || ""}</span>
        ${scoresBlock}
        <p class="hof-quote">"${h.quote}"</p>
      </div>
    `;
  }).join("");

  // Contact
  document.getElementById("contactGrid").innerHTML = CONFIG.contact.map(c => `
    <a class="contact-card reveal" href="${c.href}">
      <span class="label">${c.label}</span>
      <span class="value">${c.value}</span>
    </a>
  `).join("");

  document.getElementById("year").textContent = new Date().getFullYear();

  // Dot nav
  const sections = document.querySelectorAll("main .section, header.hero, footer.footer");
  const dotNav = document.getElementById("dotNav");
  dotNav.innerHTML = Array.from(sections).map(s => `<a href="#${s.id}" data-id="${s.id}">${s.id}</a>`).join("");

  // Scroll-linked progress ribbon + active dot + reveal animations
  const ribbonFill = document.getElementById("ribbonFill");
  const dotLinks = dotNav.querySelectorAll("a");

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    ribbonFill.style.height = pct + "%";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        dotLinks.forEach(a => a.classList.toggle("active", a.dataset.id === entry.target.id));
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));

  document.querySelectorAll(".reveal").forEach(el => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.2 });
    revealObserver.observe(el);
  });

});
