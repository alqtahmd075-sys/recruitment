/* ============================================================
   منصة توظيف — البيانات + منطق الموقع (RTL)
   ============================================================ */
(function () {
  "use strict";

  const S = {
    brand: "وظيفتك",
    brandEn: "WAZIFTAK — E-RECRUITMENT",
    email: "alqtahmd070@gmail.com",
    emailKey: "732bd052-feaa-4f64-8e24-f7e9356cb83d",
    adminPass: "recruit2026",
    phone: "01202022003",
    web3forms: "https://app.web3forms.com/dashboard"
  };

  const COMPANIES = [
    { id: "technova", name: "TechNova", logo: "💻", industry: "تكنولوجيا المعلومات", size: "120 موظف", city: "القاهرة", about: "شركة برمجيات بتعمل منتجات SaaS للسوق المصري والخليجي، فريق هندسي 40 مطور." },
    { id: "pixel", name: "Pixel Studio", logo: "🎨", industry: "تصميم وتجربة المستخدم", size: "25 موظف", city: "القاهرة", about: "استوديو تصميم متخصص في واجهات المنتجات الرقمية والهوية البصرية." },
    { id: "nile", name: "Nile Insights", logo: "📊", industry: "تحليل بيانات", size: "60 موظف", city: "الجيزة", about: "بيت خبرة في تحليل البيانات ولوحات المعلومات لقطاع التجزئة والبنوك." },
    { id: "souqly", name: "Souqly", logo: "🛍️", industry: "تجارة إلكترونية", size: "200 موظف", city: "القاهرة", about: "منصة تجارة إلكترونية سريعة النمو، بتخدم أكثر من مليون مستخدم." },
    { id: "carelink", name: "CareLink", logo: "🩺", industry: "صحة رقمية", size: "80 موظف", city: "الإسكندرية", about: "منصة تربط المرضى بالأطباء والصيدليات مع توصيل الأدوية." },
    { id: "shifa", name: "صيدليات الشفا", logo: "💊", industry: "صيدليات", size: "35 فرع", city: "القاهرة", about: "سلسلة صيدليات بفروع في القاهرة والجيزة، بتركز على خدمة العميل." },
    { id: "delta", name: "Delta Foods", logo: "🍽️", industry: "أغذية ومشروبات", size: "450 موظف", city: "الإسكندرية", about: "شركة تصنيع وتوزيع مواد غذائية بعلامات تجارية معروفة في مصر." },
    { id: "cloudbay", name: "CloudBay", logo: "☁️", industry: "حوسبة سحابية", size: "90 موظف", city: "القاهرة", about: "مزود خدمات سحابية وبنية تحتية للشركات في الشرق الأوسط." }
  ];

  const j = (id, title, company, city, type, cat, level, sal, posted, applicants, summary, duties, reqs, perks) => ({
    id, title, company, city, type, cat, level, sal, posted, applicants, summary, duties, reqs, perks, featured: false
  });

  const JOBS = [
    j("fe-react", "مطور واجهات أمامية (React)", "technova", "القاهرة", "full", "تقنية", "mid", "18,000 - 28,000", "2026-12-07", 42,
      "بناء واجهات منتج SaaS بتستخدمه شركات في مصر والخليج، مع فريق منتج وتصميم.",
      ["تطوير واجهات React مع TypeScript", "تحويل تصميمات Figma لواجهات متجاوبة", "كتابة اختبارات ومراجعة كود الزملاء", "تحسين أداء الصفحات وتجربة الاستخدام"],
      ["سنتين خبرة على الأقل في React", "إتقان JavaScript وHTML/CSS", "معرفة بـ Git وسير عمل الفريق", "مهارة تواصل جيدة بالعربي والإنجليزي"],
      ["تأمين طبي", "عمل هجين 3 أيام من المكتب", "ميزانية تدريب سنوية"]),
    j("be-node", "مطور Backend (Node.js)", "technova", "القاهرة", "full", "تقنية", "mid", "20,000 - 30,000", "2026-12-06", 31,
      "تطوير خدمات الـAPI والبنية الخلفية للمنتج مع التركيز على الأداء والأمان.",
      ["بناء REST APIs بـNode.js وExpress", "تصميم قواعد بيانات PostgreSQL", "تحسين الاستعلامات والأداء", "متابعة النشر والمراقبة"],
      ["سنتان خبرة في Node.js", "معرفة جيدة بـSQL وDocker", "فهم أساسيات الأمان والتوثيق", "خبرة بـAWS ميزة إضافية"],
      ["تأمين طبي", "مكافأة أداء سنوية", "إجازات مرنة"]),
    j("ux-ui", "مصمم تجربة وواجهة مستخدم", "pixel", "القاهرة", "full", "تصميم", "junior", "12,000 - 18,000", "2026-12-08", 67,
      "تصميم تجارب وواجهات لمنتجات رقمية لشركات ناشئة، من البحث لحد التسليم للمطورين.",
      ["عمل Wireframes وPrototypes تفاعلية", "بناء Design System قابل للتطوير", "اختبار قابلية الاستخدام مع المستخدمين", "التعاون اليومي مع فريق التطوير"],
      ["بورتفوليو يوضح مشاريع UI/UX حقيقية", "إتقان Figma", "فهم مبادئ الـUX Research", "الاهتمام بالتفاصيل"],
      ["بيئة عمل مرنة", "تأمين طبي", "دورات تصميم مدفوعة"]),
    j("data-analyst", "محلل بيانات", "nile", "الجيزة", "full", "بيانات", "junior", "14,000 - 20,000", "2026-12-05", 54,
      "تحليل بيانات العملاء وبناء لوحات معلومات تدعم قرارات الإدارة.",
      ["تنظيف وتحليل البيانات بـSQL وPython", "بناء لوحات على Power BI", "كتابة تقارير شهرية بالأرقام والرؤى", "متابعة مؤشرات الأداء مع فرق الأعمال"],
      ["خبرة عملية بـSQL", "معرفة بـPower BI أو Tableau", "Excel متقدم", "قدرة على سرد القصة من البيانات"],
      ["تأمين طبي", "ميزانية تدريب", "مواعيد مرنة"]),
    j("mkt-spec", "أخصائي تسويق رقمي", "souqly", "القاهرة", "full", "تسويق", "mid", "10,000 - 16,000", "2026-12-04", 88,
      "إدارة حملات التسويق الرقمي على Meta وGoogle وقياس العائد على الإنفاق.",
      ["تخطيط وتنفيذ الحملات المدفوعة", "تحليل نتائج الحملات وتحسينها", "التنسيق مع فريق المحتوى والتصميم", "متابعة ميزانية التسويق"],
      ["خبرة سنة على الأقل في إدارة الحملات", "معرفة بـGoogle Analytics", "مهارة كتابة إعلانية", "تحليل الأرقام"],
      ["بونص شهري على الأداء", "تأمين طبي", "خصم على مشتريات المنصة"]),
    j("support-remote", "خدمة عملاء (عن بُعد)", "souqly", "عن بُعد", "remote", "دعم", "junior", "8,000 - 12,000", "2026-12-08", 121,
      "الرد على استفسارات العملاء عبر المحادثات والتليفون وحل مشاكل الطلبات.",
      ["الرد على العملاء خلال دقائق", "متابعة الطلبات والمشاكل لحد الحل", "توثيق الحالات على النظام", "التنسيق مع فرق المخازن والتوصيل"],
      ["مهارة تواصل وكتابة واضحة", "تحمّل ضغط العمل", "معرفة بالكمبيوتر والأنظمة", "سرعة إنترنت جيدة"],
      ["عمل من البيت بالكامل", "ورديات مرنة", "تأمين طبي بعد 6 شهور"]),
    j("flutter", "مطور تطبيقات Flutter", "carelink", "الإسكندرية", "full", "تقنية", "mid", "18,000 - 26,000", "2026-12-03", 39,
      "تطوير تطبيق المرضى والربط مع خدمات الأطباء والصيدليات.",
      ["تطوير شاشات التطبيق بـFlutter", "الربط مع APIs الخدمات", "نشر التحديثات على المتاجر", "متابعة الأعطال وإصلاحها"],
      ["خبرة سنة في Flutter", "فهم إدارة الحالة (Riverpod/Bloc)", "معرفة بـFirebase", "نشر تطبيق على المتاجر ميزة"],
      ["تأمين طبي", "عمل هجين", "أسهم موظفين"]),
    j("pharmacist", "صيدلي", "shifa", "القاهرة", "full", "صحة", "mid", "9,000 - 14,000", "2026-12-07", 23,
      "العمل داخل فرع الصيدلية: صرف الروشتات، الاستشارة الدوائية، وإدارة المخزون.",
      ["صرف الأدوية وشرح الجرعات", "مراجعة المخزون والصلاحيات", "التعامل مع الروشتات الإلكترونية", "متابعة العملاء الدائمين"],
      ["بكالوريوس صيدلة", "كارنيه نقابة الصيادلة", "خبرة سنة في صيدلية ميزة", "أسلوب تعامل جيد"],
      ["تأمين طبي", "بونص شهري", "تأمين اجتماعي"]),
    j("sales", "مندوب مبيعات", "delta", "الإسكندرية", "full", "مبيعات", "junior", "7,000 - 11,000 + عمولة", "2026-12-02", 46,
      "زيارة العملاء وتجار التجزئة وفتح أسواق جديدة لمنتجات الشركة.",
      ["زيارة العملاء بشكل يومي", "تحقيق تارجت البيع الشهري", "تجميع معلومات السوق", "متابعة التحصيل"],
      ["رخصة قيادة سارية", "خبرة سنة في البيع الميداني", "شخصية نشيطة", "استعداد للتنقل"],
      ["عمولة مجزية", "سيارة الشركة", "تأمين طبي"]),
    j("hr", "أخصائي موارد بشرية", "delta", "القاهرة", "full", "موارد بشرية", "mid", "11,000 - 16,000", "2026-12-06", 57,
      "إدارة التوظيف والمقابلات وتجربة الموظف من أول يوم لحد الخروج.",
      ["تنسيق إعلانات الوظائف وفرز السير", "إجراء المقابلات المبدئية", "متابعة ملفات الموظفين والتقييمات", "تنظيم التدريب الداخلي"],
      ["خبرة سنتين في HR", "معرفة بقانون العمل المصري", "مهارة مقابلات وتقييم", "إتقان Excel"],
      ["تأمين طبي", "إجازات سنوية", "دورات HR معتمدة"]),
    j("gd-part", "مصمم جرافيك (دوام جزئي)", "pixel", "عن بُعد", "part", "تصميم", "junior", "6,000 - 9,000", "2026-12-08", 74,
      "تصميم محتوى السوشيال ميديا والهوية البصرية للعملاء بكميات شهرية.",
      ["تصميم منشورات وإعلانات", "تطوير هويات بصرية للعملاء", "تجهيز ملفات التسليم للطباعة", "مراجعة الملاحظات وتعديلها"],
      ["إتقان Photoshop وIllustrator", "بورتفوليو أعمال", "الالتزام بمواعيد التسليم", "معرفة بمواصفات الطباعة"],
      ["شغل من البيت", "مرونة في المواعيد", "أعمال إضافية مدفوعة"]),
    j("qa", "مهندس اختبار جودة", "technova", "القاهرة", "full", "تقنية", "mid", "15,000 - 22,000", "2026-12-01", 29,
      "كتابة وتنفيذ خطط الاختبار لمنتجات الويب والموبايل قبل كل إصدار.",
      ["كتابة حالات اختبار يدوية", "اختبار الـAPIs", "أتمتة الاختبارات بـPlaywright", "تسجيل الأعطال ومتابعتها"],
      ["خبرة سنة في QA", "معرفة بأدوات الأتمتة", "فهم دورة حياة تطوير البرمجيات", "دقة في التفاصيل"],
      ["تأمين طبي", "عمل هجين", "مكافأة إصدارات"]),
    j("content", "كاتب محتوى (عربي)", "souqly", "عن بُعد", "part", "محتوى", "junior", "6,000 - 10,000", "2026-12-05", 93,
      "كتابة محتوى تسويقي ومقالات ووصف منتجات للمنصة بالعربية الفصحى.",
      ["كتابة مقالات وأدلة شراء", "وصف منتجات بشكل مقنع", "مراجعة لغوية للمحتوى", "التنسيق مع فريق SEO"],
      ["خبرة كتابة سابقة", "إتقان العربية والإنجليزية", "فهم أساسيات SEO", "تسليم في المواعيد"],
      ["عمل عن بُعد", "أجور حسب المشروع", "خطة نمو"]),
    j("accountant", "محاسب", "nile", "الجيزة", "full", "مالية", "mid", "10,000 - 15,000", "2026-11-30", 35,
      "مسك دفاتر الحسابات الشهرية وإعداد التقارير المالية والمطابقات البنكية.",
      ["تسجيل القيود اليومية", "إعداد الميزانية الشهرية", "المطابقات البنكية", "تجهيز الإقرارات الضريبية"],
      ["بكالوريوس تجارة", "خبرة سنتين محاسبة", "إتقان Excel وبرامج المحاسبة", "معرفة بالضرائب"],
      ["تأمين طبي", "تأمين اجتماعي", "بيئة عمل مستقرة"]),
    j("devops", "مهندس DevOps", "cloudbay", "القاهرة", "full", "تقنية", "senior", "30,000 - 45,000", "2026-12-07", 18,
      "إدارة البنية السحابية وخطوط النشر للعملاء مع التركيز على الاستمرارية.",
      ["بناء خطوط CI/CD", "إدارة Kubernetes على السحابة", "مراقبة الأنظمة والتنبيهات", "تأمين البيئات"],
      ["5 سنوات خبرة في الأنظمة", "إتقان Docker وKubernetes", "خبرة AWS أو Azure", "معرفة بأدوات المراقبة"],
      ["تأمين طبي شامل", "عمل هجين", "أسهم موظفين"]),
    j("intern-web", "تدريب صيفي: تطوير ويب", "technova", "القاهرة", "intern", "تقنية", "junior", "4,000 - 6,000", "2026-12-08", 156,
      "برنامج تدريبي 3 شهور على تطوير الويب مع فريق هندسي ومشروع تخرج حقيقي.",
      ["تعلّم HTML/CSS/JavaScript", "تنفيذ مهام صغيرة داخل الفريق", "مشروع تخرج منشور", "جلسات إرشاد أسبوعية"],
      ["طالب في السنة الثالثة أو الرابعة", "شغف بالبرمجة", "معرفة أساسية بـJavaScript", "التفرغ 4 أيام أسبوعيًا"],
      ["شهادة إتمام", "إمكانية تعيين", "مكافأة شهرية"]),
    j("ops", "منسق عمليات", "carelink", "الإسكندرية", "full", "عمليات", "junior", "9,000 - 13,000", "2026-12-04", 44,
      "تنسيق عمليات التوصيل والمواعيد بين الأطباء والصيدليات والعملاء.",
      ["متابعة مواعيد التوصيل", "التنسيق مع الصيدليات", "حل مشاكل التأخير", "تقارير يومية للأداء"],
      ["خبرة سنة في العمليات أو الدعم", "إتقان Excel", "مهارة تنظيم", "العمل تحت ضغط"],
      ["تأمين طبي", "بونص أداء", "إجازات سنوية"]),
    j("pm", "مدير منتج", "cloudbay", "القاهرة", "full", "منتج", "senior", "28,000 - 40,000", "2026-12-06", 26,
      "قيادة خطة المنتج من البحث عن احتياج السوق لحد إطلاق الميزات وقياس أثرها.",
      ["كتابة متطلبات المنتج", "تحديد أولويات الخطة ربع سنويًا", "العمل مع الهندسة والتصميم", "قياس أثر الميزات على المستخدمين"],
      ["4 سنوات خبرة في إدارة المنتجات", "خبرة مع منتجات B2B", "تحليل بيانات قوي", "إتقان التواصل بالإنجليزية"],
      ["تأمين طبي شامل", "أسهم موظفين", "ميزانية تدريب"]),
    j("fe-senior", "مطور واجهات أمامية أول", "souqly", "القاهرة", "full", "تقنية", "senior", "25,000 - 35,000", "2026-12-08", 22,
      "قيادة تطوير واجهة المنصة وتوجيه الفريق الأصغر في الممارسات الحديثة.",
      ["تطوير ميزات معقدة بـReact", "مراجعة كود الفريق", "تحسين الأداء والوصولية", "توجيه المطورين الجدد"],
      ["4 سنوات خبرة في الواجهات", "إتقان React وTypeScript", "خبرة في تحسين الأداء", "مهارة قيادة"],
      ["تأمين طبي", "عمل هجين", "بونص سنوي"]),
    j("bd", "أخصائي تطوير أعمال", "delta", "القاهرة", "full", "مبيعات", "mid", "12,000 - 18,000 + بونص", "2026-12-02", 33,
      "فتح قنوات توزيع جديدة وإدارة علاقات الموزعين والسلاسل الكبرى.",
      ["التفاوض مع السلاسل الكبرى", "دراسة السوق والمنافسين", "إعداد عروض الأسعار", "متابعة عقود التوزيع"],
      ["خبرة سنتين في تطوير الأعمال", "مهارة تفاوض", "إتقان Excel والعروض", "رخصة قيادة"],
      ["بونص ربع سنوي", "تأمين طبي", "بدل مواصلات"])
  ];
  JOBS.forEach((x, i) => { x.featured = [0, 2, 6, 14].includes(i); });

  /* ---------------- helpers ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const digits = (v) => String(v || "").replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s\-()]/g, "");
  const comp = (id) => COMPANIES.find((c) => c.id === id) || { name: "", logo: "🏢", city: "", about: "", industry: "", size: "" };
  const job = (id) => JOBS.find((x) => x.id === id);
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const TYPES = { full: "دوام كامل", part: "دوام جزئي", remote: "عن بُعد", intern: "تدريب" };
  const LEVELS = { junior: "مبتدئ", mid: "متوسط", senior: "خبير" };
  const STATUS = {
    new: { label: "طلب جديد", cls: "new" },
    review: { label: "قيد المراجعة", cls: "preparing" },
    short: { label: "قائمة مختصرة", cls: "shipped" },
    interview: { label: "مقابلة", cls: "shipped" },
    hired: { label: "تم التعيين", cls: "delivered" },
    rejected: { label: "مرفوض", cls: "canceled" }
  };
  const APPS = "rec_applications";

  let toastT = null;
  function toast(msg, kind) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.className = "toast show " + (kind || "");
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.className = "toast " + (kind || ""); }, 2600);
  }
  function ago(iso) {
    const d = Math.floor((Date.now() - new Date(iso + "T09:00:00").getTime()) / 86400000);
    if (d <= 0) return "النهاردة";
    if (d === 1) return "امبارح";
    if (d < 30) return "من " + d + " يوم";
    return "من " + Math.round(d / 30) + " شهر";
  }

  const V = (window.RV = {});

  function jobCard(x) {
    const c = comp(x.company);
    return '<article class="p-card">' +
      '<a href="#/job/' + x.id + '" class="p-tile" style="background:var(--brand-soft)">' +
        (x.featured ? '<span class="p-flag">وظيفة مميزة</span>' : "") + "<span>" + c.logo + "</span></a>" +
      '<div class="p-body">' +
        '<span class="p-cat">' + esc(c.name) + " • " + esc(x.city) + "</span>" +
        '<a href="#/job/' + x.id + '"><h3 class="p-name">' + esc(x.title) + "</h3></a>" +
        '<span class="p-brand">' + TYPES[x.type] + " • " + LEVELS[x.level] + "</span>" +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><span class="pill">' + esc(x.cat) + '</span><span class="pill">' + esc(x.sal) + " ج.م</span></div>" +
        '<div class="p-foot"><span class="rating">🕒 ' + ago(x.posted) + "</span>" +
          '<a class="btn btn-sm" href="#/apply/' + x.id + '">قدّم الآن</a></div>' +
      "</div></article>";
  }

  /* ---------------- home ---------------- */
  V.home = {
    render() {
      const latest = JOBS.slice().sort((a, b) => b.posted.localeCompare(a.posted)).slice(0, 6);
      const featured = JOBS.filter((x) => x.featured);
      return (
        '<section class="hero"><div class="wrap">' +
          "<div>" +
            '<span class="eyebrow">🚀 ' + JOBS.length + " وظيفة متاحة في " + COMPANIES.length + " شركة</span>" +
            "<h1>وظيفتك الجديدة <em>على بُعد</em><br>خطوة واحدة</h1>" +
            '<p class="lead">ابحث عن وظيفة تناسب خبرتك، قدّم في دقيقة واحدة، وتابع حالة طلبك خطوة بخطوة. الشركات بتشوف طلبك فورًا.</p>' +
            '<form class="hero-search" id="heroSearch">' +
              '<input id="heroQ" type="search" placeholder="ابحث بالمسمى الوظيفي… مثال: مصمم" aria-label="ابحث عن وظيفة">' +
              '<button class="btn" type="submit">ابحث 🔍</button>' +
            "</form>" +
            '<div class="hero-stats">' +
              "<div><b>" + JOBS.length + "</b><span>وظيفة متاحة</span></div>" +
              "<div><b>" + COMPANIES.length + "</b><span>شركة مسجلة</span></div>" +
              "<div><b>1,240</b><span>طلب تقديم</span></div>" +
            "</div>" +
          "</div>" +
          '<aside class="hero-card"><h3>إزاي بتشتغل المنصة؟</h3><ul>' +
            '<li><i>🔍</i><div><b>ابحث وفلتر</b>بالمدينة ونوع الدوام والمستوى</div></li>' +
            '<li><i>📄</i><div><b>قدّم في دقيقة</b>فورم قصير وواضح بدون تعقيد</div></li>' +
            '<li><i>📨</i><div><b>طلبك يوصل فورًا</b>للفريق المسؤول عن الوظيفة</div></li>' +
            '<li><i>📊</i><div><b>تابع الحالة</b>مراجعة، قائمة مختصرة، مقابلة</div></li>' +
          "</ul></aside>" +
        "</div></section>" +

        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><div><h2>تصفح حسب التخصص</h2><p>اختار المجال اللي خبرتك فيه</p></div><a href="#/jobs">كل الوظائف ←</a></div>' +
          '<div class="chips">' + Array.from(new Set(JOBS.map((x) => x.cat))).map(function (c) {
            return '<a class="chip" href="#/jobs?cat=' + encodeURIComponent(c) + '">' + esc(c) + "</a>";
          }).join("") + "</div>" +
        "</div></section>" +

        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><div><h2>أحدث الوظائف</h2><p>وظائف اتنشرت خلال الأيام اللي فاتت</p></div><a href="#/jobs">شوف الكل ←</a></div>' +
          '<div class="grid-products">' + latest.map(jobCard).join("") + "</div>" +
        "</div></section>" +

        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><div><h2>شركات بتوظّف دلوقتي</h2><p>اضغط على الشركة تشوف كل وظايفها</p></div></div>' +
          '<div class="cat-grid">' + COMPANIES.map(function (c) {
            const n = JOBS.filter((x) => x.company === c.id).length;
            return '<a class="cat-card" href="#/jobs?co=' + c.id + '"><div class="ico" style="background:var(--brand-soft)">' + c.logo + "</div>" +
              "<b>" + esc(c.name) + "</b><span>" + n + " وظيفة • " + esc(c.city) + "</span></a>";
          }).join("") + "</div>" +
        "</div></section>" +

        '<section class="section alt"><div class="wrap">' +
          '<div class="section-head"><div><h2>وظائف مميزة</h2></div></div>' +
          '<div class="grid-products">' + featured.map(jobCard).join("") + "</div>" +
        "</div></section>" +

        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><div><h2>خطوات التقديم</h2><p>3 خطوات بس</p></div></div>' +
          '<div class="steps">' +
            '<div class="step"><b>اختار الوظيفة</b><p>افلتر بالمسمى أو المدينة أو نوع الدوام وشوف التفاصيل كاملة.</p></div>' +
            '<div class="step"><b>املأ الطلب</b><p>بياناتك ومهاراتك ولينك السيرة الذاتية في فورم واحد.</p></div>' +
            '<div class="step"><b>تابع الرد</b><p>طلبك يوصل للشركة فورًا، وبتتابع حالته من صفحة المتابعة.</p></div>' +
          "</div>" +
        "</div></section>"
      );
    },
    mount() {
      const f = $("#heroSearch");
      if (f) f.addEventListener("submit", function (e) {
        e.preventDefault();
        const q = ($("#heroQ").value || "").trim();
        location.hash = "#/jobs" + (q ? "?q=" + encodeURIComponent(q) : "");
      });
    }
  };

  /* ---------------- jobs list ---------------- */
  V.jobs = {
    render(seg, p) {
      const q = (p.get("q") || "").trim();
      const city = p.get("city") || "";
      const type = p.get("type") || "";
      const cat = p.get("cat") || "";
      const level = p.get("level") || "";
      const co = p.get("co") || "";
      let list = JOBS.slice();
      if (q) {
        const n = q.toLowerCase();
        list = list.filter((x) => (x.title + " " + x.cat + " " + x.summary + " " + comp(x.company).name).toLowerCase().includes(n));
      }
      if (city) list = list.filter((x) => x.city === city);
      if (type) list = list.filter((x) => x.type === type);
      if (cat) list = list.filter((x) => x.cat === cat);
      if (level) list = list.filter((x) => x.level === level);
      if (co) list = list.filter((x) => x.company === co);
      list.sort((a, b) => b.posted.localeCompare(a.posted));

      const link = (o) => {
        const np = new URLSearchParams();
        const vals = { q, city, type, cat, level, co };
        Object.keys(o).forEach((k) => { vals[k] = o[k]; });
        Object.keys(vals).forEach((k) => { if (vals[k]) np.set(k, vals[k]); });
        const s = np.toString();
        return "#/jobs" + (s ? "?" + s : "");
      };
      const cities = Array.from(new Set(JOBS.map((x) => x.city)));
      const cats = Array.from(new Set(JOBS.map((x) => x.cat)));
      const opt = (arr, cur, key, labelFn) => arr.map(function (v) {
        return '<a class="f-opt" href="' + link({ [key]: v }) + '" style="' + (cur === v ? "color:var(--brand-dark);font-weight:800" : "") + '"><span>' + esc(labelFn ? labelFn(v) : v) + "</span></a>";
      }).join("");

      return (
        '<div class="wrap"><div class="crumbs"><a href="#/">الرئيسية</a> ‹ <span>الوظائف</span></div></div>' +
        '<section class="section tight"><div class="wrap">' +
          '<div class="section-head"><div><h2>' + (q ? 'نتائج البحث عن "' + esc(q) + '"' : "كل الوظائف المتاحة") + "</h2>" +
            "<p>" + list.length + " وظيفة مطابقة</p></div>" +
            '<form class="search-pill" id="jobsSearch" style="min-width:280px"><span>🔍</span>' +
            '<input type="search" id="jobsQ" value="' + esc(q) + '" placeholder="ابحث بالمسمى الوظيفي…" aria-label="بحث"></form>' +
          "</div>" +
          '<div class="shop"><aside class="filters">' +
            '<div class="f-group"><h4>المدينة</h4><a class="f-opt" href="' + link({ city: "" }) + '"><span>كل المدن</span></a>' + opt(cities, city, "city") + "</div>" +
            '<div class="f-group"><h4>نوع الدوام</h4><a class="f-opt" href="' + link({ type: "" }) + '"><span>الكل</span></a>' +
              Object.keys(TYPES).map(function (k) {
                return '<a class="f-opt" href="' + link({ type: k }) + '" style="' + (type === k ? "color:var(--brand-dark);font-weight:800" : "") + '"><span>' + TYPES[k] + "</span></a>";
              }).join("") + "</div>" +
            '<div class="f-group"><h4>المستوى</h4><a class="f-opt" href="' + link({ level: "" }) + '"><span>الكل</span></a>' +
              Object.keys(LEVELS).map(function (k) {
                return '<a class="f-opt" href="' + link({ level: k }) + '" style="' + (level === k ? "color:var(--brand-dark);font-weight:800" : "") + '"><span>' + LEVELS[k] + "</span></a>";
              }).join("") + "</div>" +
            '<div class="f-group"><h4>التخصص</h4><a class="f-opt" href="' + link({ cat: "" }) + '"><span>الكل</span></a>' + opt(cats, cat, "cat") + "</div>" +
          "</aside><div>" +
            (co ? '<div class="note">بتشوف وظايف شركة ' + esc(comp(co).name) + ' بس. <a href="' + link({ co: "" }) + '" style="text-decoration:underline">شوف كل الشركات</a></div>' : "") +
            (list.length ? '<div class="grid-products">' + list.map(jobCard).join("") + "</div>"
              : '<div class="empty"><div class="ico">🔍</div><h3>مفيش وظائف مطابقة</h3><p>جرّب فلتر أوسع أو كلمة بحث تانية.</p><a class="btn btn-ghost" href="#/jobs">اعرض كل الوظائف</a></div>') +
          "</div></div>" +
        "</div></section>"
      );
    },
    mount() {
      const f = $("#jobsSearch");
      if (f) f.addEventListener("submit", function (e) {
        e.preventDefault();
        const p = new URLSearchParams(location.hash.split("?")[1] || "");
        const v = ($("#jobsQ").value || "").trim();
        if (v) p.set("q", v); else p.delete("q");
        location.hash = "#/jobs" + (p.toString() ? "?" + p.toString() : "");
      });
    }
  };

  /* ---------------- job detail ---------------- */
  V.job = {
    render(seg) {
      const x = job(seg[0]);
      if (!x) return '<div class="wrap"><div class="empty" style="margin:40px 0"><div class="ico">🧭</div><h3>الوظيفة غير موجودة</h3><p>يمكن الوظيفة اتقفلت أو الرابط قديم.</p><a class="btn" href="#/jobs">ارجع للوظائف</a></div></div>';
      const c = comp(x.company);
      const related = JOBS.filter((y) => y.cat === x.cat && y.id !== x.id).slice(0, 3);
      return (
        '<div class="wrap"><div class="crumbs"><a href="#/">الرئيسية</a> ‹ <a href="#/jobs">الوظائف</a> ‹ <span>' + esc(x.title) + "</span></div>" +
        '<div class="pd">' +
          '<div><div class="pd-media" style="background:var(--brand-soft)"><span>' + c.logo + "</span></div>" +
            '<div class="assurance"><div><b>' + esc(c.name) + "</b>" + esc(c.industry) + "</div>" +
            "<div><b>" + esc(c.size) + "</b>حجم الشركة</div><div><b>" + esc(x.applicants) + "</b>متقدم للوظيفة</div></div></div>" +
          '<div class="pd-info">' +
            '<span class="p-cat">' + esc(c.name) + " • " + esc(x.city) + "</span>" +
            "<h1>" + esc(x.title) + "</h1>" +
            '<div class="pd-meta"><span class="pill">' + TYPES[x.type] + '</span><span class="pill">' + LEVELS[x.level] + '</span>' +
              '<span class="pill">' + esc(x.cat) + '</span><span class="rating">🕒 نُشرت ' + ago(x.posted) + "</span></div>" +
            '<div class="pd-price"><b>' + esc(x.sal) + '</b><span style="color:var(--muted);font-size:.9rem">ج.م / شهر</span></div>' +
            '<p class="pd-desc">' + esc(x.summary) + "</p>" +
            '<div class="buy-row"><a class="btn btn-block" href="#/apply/' + x.id + '">قدّم على الوظيفة ←</a></div>' +
            '<div class="tabs" id="jobTabs"><button class="active" data-tab="desc">الوصف</button>' +
              '<button data-tab="duties">المهام</button><button data-tab="reqs">المتطلبات</button><button data-tab="perks">المزايا</button></div>' +
            '<div class="tab-panel" id="jobPanel">' + esc(x.summary) + "</div>" +
          "</div>" +
        "</div>" +
        (related.length ? '<section class="section tight"><div class="section-head"><div><h2>وظائف مشابهة</h2></div><a href="#/jobs?cat=' + encodeURIComponent(x.cat) + '">شوف الكل ←</a></div><div class="grid-products">' + related.map(jobCard).join("") + "</div></section>" : "") +
        "</div>"
      );
    },
    mount(seg) {
      const x = job(seg[0]); if (!x) return;
      const panels = {
        desc: x.summary,
        duties: x.duties,
        reqs: x.reqs,
        perks: x.perks
      };
      $("#jobTabs").addEventListener("click", function (e) {
        const b = e.target.closest("[data-tab]"); if (!b) return;
        $$("#jobTabs button").forEach((y) => y.classList.remove("active"));
        b.classList.add("active");
        const val = panels[b.dataset.tab];
        $("#jobPanel").innerHTML = Array.isArray(val)
          ? "<ul>" + val.map((v) => "<li>" + esc(v) + "</li>").join("") + "</ul>"
          : esc(val);
      });
    }
  };

  /* ---------------- apply ---------------- */
  V.apply = {
    render(seg) {
      const x = job(seg[0]);
      if (!x) return '<div class="wrap"><div class="empty" style="margin:40px 0"><div class="ico">🧭</div><h3>الوظيفة غير موجودة</h3><a class="btn" href="#/jobs">كل الوظائف</a></div></div>';
      const c = comp(x.company);
      return (
        '<div class="wrap"><div class="crumbs"><a href="#/">الرئيسية</a> ‹ <a href="#/jobs">الوظائف</a> ‹ <a href="#/job/' + x.id + '">' + esc(x.title) + "</a> ‹ <span>تقديم</span></div></div>" +
        '<section class="section tight"><div class="wrap">' +
          '<div class="section-head"><div><h2>التقديم على: ' + esc(x.title) + "</h2><p>" + esc(c.name) + " • " + esc(x.city) + " • " + TYPES[x.type] + "</p></div></div>" +
          '<div class="cart-grid"><form id="applyForm" novalidate>' +
            '<div class="form-card"><h3><span class="n">1</span> بياناتك</h3><p class="hint">البيانات دي بتوصل لفريق التوظيف مباشرة.</p>' +
              '<div class="form-grid">' +
                '<div class="field"><label for="a_name">الاسم بالكامل</label><input id="a_name" autocomplete="name" placeholder="مثال: أحمد محمود"><div class="err">اكتب الاسم (3 حروف على الأقل)</div></div>' +
                '<div class="field"><label for="a_email">البريد الإلكتروني</label><input id="a_email" type="email" autocomplete="email" placeholder="you@mail.com"><div class="err">اكتب إيميل صحيح</div></div>' +
                '<div class="field"><label for="a_phone">رقم الموبايل</label><input id="a_phone" inputmode="tel" placeholder="01xxxxxxxxx"><div class="err">رقم موبايل مصري غير صحيح</div></div>' +
                '<div class="field"><label for="a_city">المدينة</label><input id="a_city" placeholder="مثال: القاهرة"><div class="err">اكتب المدينة</div></div>' +
              "</div></div>" +
            '<div class="form-card"><h3><span class="n">2</span> خبرتك</h3><p class="hint">ساعدنا نفهم خبرتك بشكل أسرع.</p>' +
              '<div class="form-grid">' +
                '<div class="field"><label for="a_title">المسمى الوظيفي الحالي</label><input id="a_title" placeholder="مثال: مطور واجهات"></div>' +
                '<div class="field"><label for="a_years">سنوات الخبرة</label><select id="a_years"><option>أقل من سنة</option><option>1 - 2 سنة</option><option>3 - 5 سنوات</option><option>أكثر من 5 سنوات</option></select></div>' +
                '<div class="field full"><label for="a_cv">لينك السيرة الذاتية (Google Drive أو LinkedIn)</label><input id="a_cv" placeholder="https://drive.google.com/..."><div class="err">اكتب لينك صحيح يبدأ بـ https://</div></div>' +
                '<div class="field full"><label for="a_cover">نبذة عنك (اختياري)</label><textarea id="a_cover" placeholder="اكتب سطرين عن خبرتك وليه مناسب للوظيفة"></textarea></div>' +
              "</div></div>" +
            '<button class="btn btn-block" type="submit" id="applyBtn" style="padding:16px;font-size:1.02rem">إرسال الطلب</button>' +
            '<p style="font-size:.78rem;color:var(--muted);margin-top:10px;text-align:center">بإرسال الطلب، بياناتك تُرسل لفريق التوظيف في ' + esc(c.name) + " لمراجعة طلبك فقط.</p>" +
          "</form>" +
          '<aside class="summary"><h3>ملخص الوظيفة</h3>' +
            '<div class="sum-row"><span>الشركة</span><b>' + esc(c.name) + "</b></div>" +
            '<div class="sum-row"><span>المدينة</span><b>' + esc(x.city) + "</b></div>" +
            '<div class="sum-row"><span>نوع الدوام</span><b>' + TYPES[x.type] + "</b></div>" +
            '<div class="sum-row"><span>المستوى</span><b>' + LEVELS[x.level] + "</b></div>" +
            '<div class="sum-row total"><span>الراتب</span><b>' + esc(x.sal) + " ج.م</b></div>" +
            '<a class="btn btn-ghost btn-block" href="#/job/' + x.id + '" style="margin-top:12px">تفاصيل الوظيفة</a>' +
            '<a class="btn btn-ghost btn-block" href="#/myapps" style="margin-top:8px">طلباتي السابقة</a>' +
          "</aside></div>" +
        "</div></section>"
      );
    },
    mount(seg) {
      const x = job(seg[0]); const f = $("#applyForm");
      if (!f) return;
      const mark = (id, ok) => { const el = $(id); el.closest(".field").classList.toggle("bad", !ok); return ok; };
      f.addEventListener("submit", async function (e) {
        e.preventDefault();
        const name = $("#a_name").value.trim();
        const email = $("#a_email").value.trim();
        const phone = digits($("#a_phone").value);
        const city = $("#a_city").value.trim();
        const cv = $("#a_cv").value.trim();
        const okAll = [
          mark("#a_name", name.length >= 3),
          mark("#a_email", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)),
          mark("#a_phone", /^01[0125]\d{8}$/.test(phone)),
          mark("#a_city", city.length >= 2),
          mark("#a_cv", /^https?:\/\/.+/i.test(cv))
        ].every(Boolean);
        if (!okAll) { toast("راجع الحقول الناقصة في الطلب", "bad"); return; }
        const btn = $("#applyBtn");
        btn.disabled = true; btn.textContent = "جاري إرسال الطلب…";
        const app = {
          id: "APP-" + String(Date.now()).slice(-6),
          jobId: x.id, jobTitle: x.title, company: comp(x.company).name,
          name: name, email: email, phone: phone, city: city,
          title: $("#a_title").value.trim(), years: $("#a_years").value,
          cv: cv, cover: $("#a_cover").value.trim(),
          at: new Date().toISOString(), status: "new", emailed: false
        };
        let emailed = false;
        try {
          const r = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: S.emailKey,
              subject: "📄 طلب توظيف جديد — " + x.title + " — " + name,
              from_name: "منصة وظيفتك — طلب تقديم",
              botcheck: false,
              "رقم الطلب": app.id,
              "الوظيفة": x.title,
              "الشركة": app.company,
              "الاسم": name,
              "الإيميل": email,
              "الموبايل": phone,
              "المدينة": city,
              "المسمى الحالي": app.title || "—",
              "سنوات الخبرة": app.years,
              "لينك السيرة الذاتية": cv,
              "نبذة": app.cover || "—",
              "وقت التقديم": new Date(app.at).toLocaleString("ar-EG")
            })
          });
          const jr = await r.json();
          emailed = !!jr.success;
        } catch (err) { emailed = false; }
        app.emailed = emailed;
        const all = LS.get(APPS, []); all.unshift(app); LS.set(APPS, all.slice(0, 300));
        location.hash = "#/thanks/" + app.id + (emailed ? "" : "?mail=0");
      });
    }
  };

  /* ---------------- thanks + my applications ---------------- */
  V.thanks = {
    render(seg, p) {
      const a = LS.get(APPS, []).find((x) => x.id === seg[0]);
      if (!a) return '<div class="wrap"><div class="empty" style="margin:40px 0"><div class="ico">📄</div><h3>مفيش طلب بالرقم ده</h3><a class="btn" href="#/jobs">كل الوظائف</a></div></div>';
      return '<div class="wrap"><div class="success"><div class="tick">✓</div><h1>طلبك اتسجل واترسل</h1>' +
        "<p>فريق التوظيف في " + esc(a.company) + " هيشوف طلبك وهيتواصل معاك على " + esc(a.phone) + ".</p>" +
        '<div class="order-no">' + esc(a.id) + "</div>" +
        (p.get("mail") === "0" ? '<div class="note" style="text-align:start">تم حفظ طلبك، لكن إرسال الإشعار بالإيميل لم يكتمل. كلّمنا على ' + esc(S.phone) + " للتأكيد.</div>" : "") +
        '<div class="recap"><div class="sum-row"><span>الوظيفة</span><b>' + esc(a.jobTitle) + "</b></div>" +
        '<div class="sum-row"><span>الشركة</span><b>' + esc(a.company) + "</b></div>" +
        '<div class="sum-row"><span>الحالة</span><b><span class="st new">' + STATUS[a.status].label + "</span></b></div></div>" +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap">' +
        '<a class="btn" href="#/myapps">طلباتي</a><a class="btn btn-ghost" href="#/jobs">وظائف تانية</a></div></div></div>';
    }
  };

  V.myapps = {
    render() {
      const all = LS.get(APPS, []);
      return '<div class="wrap"><div class="crumbs"><a href="#/">الرئيسية</a> ‹ <span>طلباتي</span></div></div>' +
        '<section class="section tight"><div class="wrap"><div class="section-head"><div><h2>طلبات التقديم بتاعتك</h2><p>الطلبات المسجلة على المتصفح ده</p></div><a href="#/jobs">+ قدّم على وظيفة</a></div>' +
        (all.length ? '<div class="table-wrap"><table><thead><tr><th>رقم الطلب</th><th>الوظيفة</th><th>الشركة</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>' +
          all.map((a) => "<tr><td><b>" + esc(a.id) + "</b></td><td>" + esc(a.jobTitle) + "</td><td>" + esc(a.company) + "</td><td>" + new Date(a.at).toLocaleDateString("ar-EG") + '</td><td><span class="st ' + STATUS[a.status].cls + '">' + STATUS[a.status].label + "</span></td></tr>").join("") +
          "</tbody></table></div>"
          : '<div class="empty"><div class="ico">📄</div><h3>مفيش طلبات لسه</h3><p>اختار وظيفة وقدّم عليها في دقيقة.</p><a class="btn" href="#/jobs">تصفح الوظائف</a></div>') +
        "</div></section></div>";
    }
  };

  /* ---------------- admin ---------------- */
  V.admin = {
    render() {
      if (sessionStorage.getItem("rec_admin") !== "1") {
        return '<div class="wrap"><div class="gate"><div class="mark">🔐</div><h2>لوحة الشركة</h2><p>ادخل كود الدخول لمتابعة طلبات المتقدمين.</p>' +
          '<form id="gateForm"><input id="gatePass" type="password" placeholder="كود الدخول" style="text-align:center;margin-bottom:12px">' +
          '<button class="btn btn-block" type="submit">دخول</button></form>' +
          '<p style="margin-top:14px;font-size:.78rem">كود التجربة: <b dir="ltr">' + S.adminPass + "</b></p></div></div>";
      }
      const all = LS.get(APPS, []);
      const fresh = all.filter((a) => a.status === "new").length;
      const short = all.filter((a) => a.status === "short" || a.status === "interview").length;
      const hired = all.filter((a) => a.status === "hired").length;
      const byJob = {};
      all.forEach((a) => { byJob[a.jobTitle] = (byJob[a.jobTitle] || 0) + 1; });
      const top = Object.keys(byJob).sort((x, y) => byJob[y] - byJob[x]).slice(0, 3);
      return '<div class="wrap"><div class="crumbs"><a href="#/">الرئيسية</a> ‹ <span>لوحة الشركة</span></div></div>' +
        '<section class="section tight"><div class="wrap">' +
          '<div class="section-head"><div><h2>لوحة متابعة المتقدمين</h2><p>طلبات التقديم المسجلة على المتصفح ده</p></div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" id="seedApp">+ طلب تجريبي</button>' +
            '<button class="btn btn-danger btn-sm" id="logoutAdmin">خروج</button></div></div>' +
          '<div class="kpis"><div class="kpi"><span>إجمالي الطلبات</span><b>' + all.length + "</b></div>" +
            '<div class="kpi acc"><span>طلبات جديدة</span><b>' + fresh + "</b></div>" +
            '<div class="kpi"><span>قائمة مختصرة / مقابلات</span><b>' + short + "</b></div>" +
            '<div class="kpi"><span>تم التعيين</span><b>' + hired + "</b></div></div>" +
          '<div class="note">كل طلب تقديم بيتبعت تلقائيًا على <b dir="ltr">' + S.email + "</b>، وكل الطلبات محفوظة في لوحة <a href=\"" + S.web3forms + '" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:800">Web3Forms</a>.</div>' +
          (all.length ? '<div class="table-wrap"><table><thead><tr><th>رقم الطلب</th><th>المتقدم</th><th>الوظيفة</th><th>الخبرة</th><th>الموبايل</th><th>السيرة</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>' +
            all.map((a) => "<tr><td><b>" + esc(a.id) + "</b></td><td>" + esc(a.name) + "</td><td>" + esc(a.jobTitle) + "</td><td>" + esc(a.years) + "</td>" +
              '<td dir="ltr" style="text-align:end">' + esc(a.phone) + "</td>" +
              '<td><a href="' + esc(a.cv) + '" target="_blank" rel="noopener" style="color:var(--brand-dark);font-weight:800;text-decoration:underline">فتح</a></td>' +
              "<td>" + new Date(a.at).toLocaleDateString("ar-EG") + "</td>" +
              '<td><select data-status="' + esc(a.id) + '">' + Object.keys(STATUS).map((k) => '<option value="' + k + '"' + (a.status === k ? " selected" : "") + ">" + STATUS[k].label + "</option>").join("") + "</select></td></tr>").join("") +
            "</tbody></table></div>"
            : '<div class="empty"><div class="ico">📋</div><h3>مفيش طلبات لسه</h3><p>قدّم على وظيفة من الموقع أو اضغط «طلب تجريبي».</p><a class="btn" href="#/jobs">الوظائف</a></div>') +
          (top.length ? '<div class="form-card" style="margin-top:18px"><h3>أكتر الوظائف استقبالًا للطلبات</h3><p class="hint">أعلى 3 وظائف</p>' +
            top.map((t, i) => '<div class="sum-row"><span>' + (i + 1) + ". " + esc(t) + "</span><b>" + byJob[t] + " طلب</b></div>").join("") + "</div>" : "") +
        "</div></section></div>";
    },
    mount() {
      const g = $("#gateForm");
      if (g) g.addEventListener("submit", function (e) {
        e.preventDefault();
        if ($("#gatePass").value === S.adminPass) { sessionStorage.setItem("rec_admin", "1"); route(); }
        else toast("كود الدخول غير صحيح", "bad");
      });
      const out = $("#logoutAdmin");
      if (out) out.addEventListener("click", function () { sessionStorage.removeItem("rec_admin"); route(); });
      const seed = $("#seedApp");
      if (seed) seed.addEventListener("click", function () {
        const x = JOBS[0];
        const a = { id: "APP-" + String(Date.now()).slice(-6), jobId: x.id, jobTitle: x.title, company: comp(x.company).name,
          name: "متقدم تجريبي", email: "test@example.com", phone: "01000000000", city: "القاهرة", title: "مطور واجهات",
          years: "1 - 2 سنة", cv: "https://example.com/cv", cover: "طلب تجريبي لعرض اللوحة",
          at: new Date().toISOString(), status: "new", emailed: false };
        const all = LS.get(APPS, []); all.unshift(a); LS.set(APPS, all);
        toast("تمت إضافة طلب تجريبي", "ok"); route();
      });
      $$("[data-status]").forEach(function (s) {
        s.addEventListener("change", function () {
          const all = LS.get(APPS, []);
          const a = all.find((x) => x.id === s.dataset.status);
          if (a) { a.status = s.value; LS.set(APPS, all); toast("تم تحديث حالة الطلب " + a.id, "ok"); route(); }
        });
      });
    }
  };

  /* ---------------- router ---------------- */
  function navActive(name) {
    $$(".nav-links a").forEach(function (a) {
      a.classList.toggle("active", a.dataset.nav === name || (name === "job" && a.dataset.nav === "jobs") || (name === "apply" && a.dataset.nav === "jobs"));
    });
  }
  function route() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const parts = raw.split("?");
    const seg = parts[0].split("/").filter(Boolean);
    const params = new URLSearchParams(parts[1] || "");
    const name = seg[0] || "home";
    const view = V[name] || V.home;
    const el = $("#view");
    if (!el) return;
    el.innerHTML = view.render(seg.slice(1), params);
    navActive(name);
    if (view.mount) view.mount(seg.slice(1), params);
    window.scrollTo(0, 0);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
    const f = $("#navSearch");
    if (f) f.addEventListener("submit", function (e) {
      e.preventDefault();
      const q = $("#navQ").value.trim();
      location.hash = "#/jobs" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
    window.addEventListener("hashchange", route);
    route();
  });
})();
