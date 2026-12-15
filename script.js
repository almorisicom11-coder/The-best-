const repos = [
  {
    name: "orca",
    category: "تنفيذ متعدد",
    description: "تشغيل أسطول من وكلاء البرمجة عبر اشتراكاتك على سطح المكتب والجوال أو بيئة تشغيل بعيدة.",
    tags: ["Copilot", "Claude", "Codex"],
    accent: "#69a5ff",
    icon: "OR",
    featured: 1
  },
  {
    name: "plannotator",
    category: "التخطيط والمراجعة",
    description: "مراجعة خطط الوكلاء والموافقة عليها وإضافة التعليقات ومشاركة الملاحظات داخل مساحة العمل.",
    tags: ["Agents", "Planning", "Review"],
    accent: "#63c8e8",
    icon: "PL",
    featured: 2
  },
  {
    name: "context-mode",
    category: "إدارة السياق",
    description: "إبقاء مخرجات الأدوات خارج سياق الوكيل لتقليل استهلاك الرموز مع بحث محلي بدون إرسال بيانات.",
    tags: ["Context", "SQLite", "Local"],
    accent: "#4b86ff",
    icon: "CM",
    featured: 3
  },
  {
    name: "Actions-Nexo",
    category: "أتمتة العمل",
    description: "اكشن نيكسو: موقع Nexo بالعربية، يعرض مشاريعك وأدواتك مع بحث وتصنيفات، ويربط الزوار بمتجر نيكسو.",
    tags: ["Nexo", "HTML", "Tailwind"],
    accent: "#ff7b72",
    icon: "AN",
    featured: 4
  },
  {
    name: "Nexo-",
    category: "أتمتة العمل",
    description: "مشروع واجهة Nexo المكمل لتنظيم العمل والأتمتة وربط الأدوات في صفحة استخدام واحدة.",
    tags: ["Nexo", "HTML", "Automation"],
    accent: "#f09b55",
    icon: "NX",
    featured: 5
  },
  {
    name: "blender-skills",
    category: "التصميم والنمذجة",
    description: "مجموعة تخصصية من مهارات Blender وMCP لبناء المشاهد وإدارة الإنتاج وربطها بأدوات الوكلاء.",
    tags: ["Blender", "MCP", "Skills"],
    accent: "#a58cff",
    icon: "BS",
    featured: 6
  },
  {
    name: "CLI-Anything",
    category: "سطر الأوامر",
    description: "تحويل البرمجيات إلى واجهات سطر أوامر قابلة للتشغيل والاستخدام الآلي بواسطة الوكلاء.",
    tags: ["CLI", "Agents", "Python"],
    accent: "#52b1ff",
    icon: "CL",
    featured: 7
  },
  {
    name: "best-skills",
    category: "مهارات الوكلاء",
    description: "مجموعة منتقاة من المهارات والأدوات الجاهزة لتوسيع قدرات الوكلاء البرمجية والعملية.",
    tags: ["Skills", "Tools", "Agents"],
    accent: "#2ec7a6",
    icon: "BS",
    featured: 8
  },
  {
    name: "last30days-skill",
    category: "البحث والتحليل",
    description: "محرك بحث اجتماعي يعمل عبر Reddit وX وYouTube وTikTok لتجميع اتجاهات وآراء آخر ثلاثين يومًا.",
    tags: ["Search", "Social", "Research"],
    accent: "#4fa1ff",
    icon: "30",
    featured: 9
  },
  {
    name: "superpowers",
    category: "مهارات الوكلاء",
    description: "إطار مهارات تشغيل الوكلاء ومنهجية تطوير تساعده على التخطيط والتنفيذ ومراجعة تغييرات المشروع.",
    tags: ["Shell", "Agents", "Workflow"],
    accent: "#39d67b",
    icon: "SP",
    featured: 10
  },
  {
    name: "awesome-design-md",
    category: "التصميم والهوية",
    description: "مكتبة قواعد تصميم بصرية لمساعدة الوكلاء على إنتاج واجهات مطابقة لعلامات وتجارب بعينها.",
    tags: ["Design", "UI", "MIT"],
    accent: "#a97dff",
    icon: "AD",
    featured: 11
  },
  {
    name: "vox-director",
    category: "الفيديو والإنتاج",
    description: "تحويل موضوع إلى فيديو شرح بصري متكامل بتنسيق Vox باستخدام Atlas Cloud وffmpeg.",
    tags: ["Video", "ffmpeg", "Atlas"],
    accent: "#5e9cff",
    icon: "VX",
    featured: 12
  }
];

const account = "almorisicom11-coder";
const grid = document.querySelector("#cardsGrid");
const filters = document.querySelector("#categories");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const emptyState = document.querySelector("#emptyState");
const toast = document.querySelector("#toast");
let activeCategory = "الكل";

const categories = ["الكل", ...new Set(repos.map(repo => repo.category))];

function repoUrl(name) {
  return `https://github.com/${account}/${name}`;
}

function renderFilters() {
  filters.innerHTML = categories.map(category =>
    `<button class="filter${category === activeCategory ? " active" : ""}" type="button" data-category="${category}">
      ${category}
    </button>`
  ).join("");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  let filtered = repos.filter(repo => {
    const matchesCategory = activeCategory === "الكل" || repo.category === activeCategory;
    const searchable = `${repo.name} ${repo.category} ${repo.description} ${repo.tags.join(" ")}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortSelect.value === "category") {
    filtered.sort((a, b) => a.category.localeCompare(b.category) || a.featured - b.featured);
  } else {
    filtered.sort((a, b) => a.featured - b.featured);
  }

  grid.innerHTML = filtered.map(repo => `
    <article class="card" style="--card-accent:${repo.accent}">
      <div class="card-main">
        <div class="card-head">
          <div class="icon" aria-hidden="true">${repo.icon}</div>
          <div class="card-title">
            <h2>${escapeHtml(repo.name)}</h2>
            <span>${repo.category}</span>
          </div>
        </div>
        <p class="card-description">${repo.description}</p>
        <div class="tags">
          ${repo.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
      <div class="card-actions">
        <a class="open-button" href="${repoUrl(repo.name)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24"><path d="M14 3h7v7m0-7-10 10M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></svg>
          فتح المستودع
        </a>
        <button class="copy-button" type="button" data-copy="${repo.name}" aria-label="نسخ أمر استنساخ ${repo.name}" title="نسخ أمر الاستنساخ">
          <svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
        </button>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length !== 0;
  document.querySelector("#repoCount").textContent = repos.length;
  document.querySelector("#categoryCount").textContent = categories.length - 1;
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderCards();
});

searchInput.addEventListener("input", renderCards);
sortSelect.addEventListener("change", renderCards);

grid.addEventListener("click", async event => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const command = `git clone ${repoUrl(button.dataset.copy)}.git`;
  try {
    await navigator.clipboard.writeText(command);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = command;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  toast.textContent = "تم نسخ أمر الاستنساخ";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
});

document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.querySelector('meta[name="theme-color"]').setAttribute(
    "content",
    document.body.classList.contains("dark") ? "#1c1e54" : "#ffffff"
  );
});

renderFilters();
renderCards();
