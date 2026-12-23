/* ============================================================================
   PROJECTS PAGE — CONTENT FILE
   ----------------------------------------------------------------------------
   This is the only file you need to edit. Add a project by copying one block
   from the `projects` list and changing the values. The design never changes.

   Every field is optional except `id` and `title`.
   Fields that start with "//" are notes for you, not used by the page.

   To add a video: copy one block in the `videos` list.
   provider: "youtube" | "vimeo" | "file"
     - youtube / vimeo -> put the video id in `src`
     - file            -> put the file path in `src`, e.g. "assets/video/demo.mp4"
   ============================================================================ */

window.SITE = {
  lang: "en",

  owner: {
    name: "Mahmoud Bashir",
    role: "Data Analyst",
    // Short line under the big headline in the hero.
    intro:
      "I turn messy data into dashboards and models people can act on. Excel, SQL, Power BI, Python. Below is the work: the models, the reports, and the walkthroughs.",
    introAr:
      "بحوّل الداتا المبعثرة لداشبوردات وموديلات بتفيد في قرار. Excel وSQL وPower BI وPython. تحت كل الشغل: الموديلات والتقارير وفيديوهات الشرح.",
    email: "mabashirma1@gmail.com",
    github: "https://github.com/MahmoudBashirData",
    linkedin: "https://www.linkedin.com/in/mahmoud-b-119a7b258",
    // Main portfolio site. Leave "" and the button hides itself.
    portfolio: "",
    location: "Egypt",
    // Shown in the small legend under the hero. Update when you add a project.
    updated: "December 2026",
    updatedAr: "ديسمبر 2026",
    skills: [
      "Python",
      "SQL",
      "Power BI",
      "Tableau",
      "Excel",
      "Pandas",
      "scikit-learn",
      "XGBoost",
      "Data Visualization",
    ],
  },

  /* ------------------------------------------------------------------------
     UI TEXT (English + Arabic). The toggle in the header switches these.
     ------------------------------------------------------------------------ */
  ui: {
    en: {
      navWork: "Work",
      navVideos: "Videos",
      navAbout: "About",
      navContact: "Contact",
      navPortfolio: "Main portfolio",
      heroEyebrow: "Selected work",
      heroTitle1: "Projects built on",
      heroTitle2: "data.",
      scroll: "Scroll",
      statProjects: "Projects",
      statFocus: "Focus",
      statFocusValue: "Analytics & ML",
      updated: "Updated",
      videosEyebrow: "01 — Watch",
      videosTitle: "Project walkthroughs",
      videosText:
        "Short recordings of the work: how the model was built, what the dashboard shows, what the numbers mean.",
      workEyebrow: "02 — The work",
      workTitle: "All projects",
      workText: "Filter by type. Every card links to the code, the report, or the live demo.",
      all: "All",
      aboutEyebrow: "03 — About",
      aboutTitle: "Who is behind this",
      aboutText:
        "IT graduate (June 2026), Kafr El-Sheikh University. Trained in data analytics through NTI/ITIDA (120 hours) and the Mazen Analytics diploma. I like the part where a number turns into a decision.",
      skillsLabel: "Toolkit",
      contactEyebrow: "04 — Contact",
      contactTitle: "Get in touch",
      contactText: "Open to data analyst roles and freelance work.",
      emailMe: "Email me",
      linkGithub: "GitHub",
      linkLinkedin: "LinkedIn",
      linkPortfolio: "Portfolio",
      linkCode: "Code",
      linkReport: "Report",
      linkDemo: "Live demo",
      linkVideo: "Video",
      inProgress: "In progress",
      comingSoon: "Video coming soon",
      play: "Play video",
      footerBuilt: "Built with data. Updated as new projects ship.",
      backToTop: "Back to top",
      emptyFilter: "No projects in this filter yet.",
    },
    ar: {
      navWork: "المشاريع",
      navVideos: "فيديوهات",
      navAbout: "عني",
      navContact: "تواصل",
      navPortfolio: "الموقع الأساسي",
      heroEyebrow: "أعمال مختارة",
      heroTitle1: "مشاريع مبنية على",
      heroTitle2: "الداتا.",
      scroll: "انزل",
      statProjects: "مشروع",
      statFocus: "التخصص",
      statFocusValue: "تحليل بيانات وتعلم آلة",
      updated: "آخر تحديث",
      videosEyebrow: "01 — شاهد",
      videosTitle: "شرح المشاريع",
      videosText: "تسجيلات قصيرة: إزاي اتبنى الموديل، والداشبورد بيوضح إيه، والأرقام معناها إيه.",
      workEyebrow: "02 — الأعمال",
      workTitle: "كل المشاريع",
      workText: "فلتر بالنوع. كل كارت فيه لينك الكود أو التقرير أو الديمو.",
      all: "الكل",
      aboutEyebrow: "03 — عني",
      aboutTitle: "مين ورا الشغل ده",
      aboutText:
        "خريج تكنولوجيا معلومات (يونيو 2026)، جامعة كفر الشيخ. تدريب تحليل بيانات من NTI/ITIDA (120 ساعة) ودبلومة Mazen Analytics. بحب الجزء اللي فيه الرقم يتحول لقرار.",
      skillsLabel: "الأدوات",
      contactEyebrow: "04 — تواصل",
      contactTitle: "تواصل معايا",
      contactText: "متاح لشغل data analyst أو مشاريع فريلانس.",
      emailMe: "ابعت إيميل",
      linkGithub: "جيت هاب",
      linkLinkedin: "لينكد إن",
      linkPortfolio: "البورتفوليو",
      linkCode: "الكود",
      linkReport: "التقرير",
      linkDemo: "ديمو مباشر",
      linkVideo: "فيديو",
      inProgress: "تحت التنفيذ",
      comingSoon: "الفيديو قريب",
      play: "شغّل الفيديو",
      footerBuilt: "مبني على الداتا. بيتحدّث مع كل مشروع جديد.",
      backToTop: "للفوق",
      emptyFilter: "مفيش مشاريع في الفلتر ده لسه.",
      categories: {
        "Machine Learning": "تعلم آلة",
        Analytics: "تحليل بيانات",
        "In progress": "تحت التنفيذ",
      },
    },
  },

  /* ------------------------------------------------------------------------
     VIDEOS — shown in the dark band under the hero.
     The first video is the big one.
     ------------------------------------------------------------------------ */
  videos: [
    {
      id: "demo",
      title: "Project walkthrough",
      description:
        "Screen recording: the problem, the data, and what the model or dashboard found.",
      titleAr: "شرح المشروع",
      descriptionAr: "تسجيل للشاشة: المشكلة، والداتا، واللي الموديل أو الداشبورد وصله.",
      provider: "file",
      src: "assets/video/demo.mp4",
      poster: "assets/img/poster.svg",
      // Set to true while you have not added the real recording yet.
      placeholder: true,
    },
    // {
    //   id: "heartai-video",
    //   title: "HeartAI — model walkthrough",
    //   description: "XGBoost pipeline, feature engineering, and the Flask API.",
    //   provider: "youtube",
    //   src: "dQw4w9WgXcQ",   // <- the part after watch?v=
    //   poster: "assets/img/art-heartai.svg",
    // },
  ],

  /* ------------------------------------------------------------------------
     PROJECTS — newest first. The first one renders as the wide featured card.
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "heartai",
      title: "HeartAI — Heart Disease Prediction",
      tagline: "Machine learning",
      description:
        "An XGBoost classifier that predicts heart disease risk from 13 clinical features, served through a Flask API and a React interface. 95.31% accuracy and 0.9847 AUC on the held-out test set.",
      category: "Machine Learning",
      stack: ["Python", "XGBoost", "scikit-learn", "Flask", "React"],
      image: "assets/img/art-heartai.svg",
      metric: { value: "95.31%", label: "accuracy" },
      metric2: { value: "0.9847", label: "AUC" },
      year: "2026",
      featured: true,
      links: {
        // The repo is private right now, so the button is hidden but the URL is kept.
        // Delete the githubHidden line (or set it to false) the moment the repo is public.
        githubHidden: true,
        github: "https://github.com/MahmoudBashirData/heart-disease-prediction",
        demo: "",
        report: "",
        video: "",
      },
      ar: {
        title: "HeartAI — توقع أمراض القلب",
        tagline: "تعلم آلة",
        description:
          "موديل XGBoost بيتوقع خطر أمراض القلب من 13 مؤشر طبي، متاح من خلال Flask API وواجهة React. دقة 95.31% وAUC 0.9847 على بيانات الاختبار.",
      },
    },
    {
      id: "superstore",
      active: false,   // hidden for now — set to true to show this project again
      title: "Global Superstore 2016",
      tagline: "Sales analysis report",
      description:
        "Exploratory analysis of a year of global retail orders: sales and profit by region, category and segment, the products that lose money, and where discounting eats the margin.",
      category: "Analytics",
      stack: ["Python", "Pandas", "Data Visualization"],
      image: "assets/img/art-superstore.svg",
      year: "2025",
      links: { github: "", demo: "", report: "" },
      ar: {
        title: "Global Superstore 2016",
        description:
          "تحليل استكشافي لسنة كاملة من أوردرات تجزئة عالمية: المبيعات والأرباح حسب المنطقة والفئة والشريحة، والمنتجات اللي بتخسر، وفين الخصومات بتاكل الهامش.",
      },
    },
    {
      id: "healthcare",
      active: false,   // hidden for now — set to true to show this project again
      title: "Healthcare Dataset",
      tagline: "Patient analytics report",
      description:
        "Analysis of hospital admissions and patient records: length of stay, condition mix, cost drivers, and the patterns that would feed an operational dashboard.",
      category: "Analytics",
      stack: ["Python", "Pandas", "Data Visualization"],
      image: "assets/img/art-healthcare.svg",
      year: "2025",
      links: { github: "", demo: "", report: "" },
      ar: {
        title: "Healthcare Dataset",
        description:
          "تحليل بيانات دخول المستشفيات وسجلات المرضى: مدة الإقامة، توزيع الحالات، أسباب التكلفة، والأنماط اللي تفيد داشبورد تشغيلي.",
      },
    },
    {
      id: "attrition",
      active: false,   // hidden for now — set to true to show this project again
      title: "HR Employee Attrition",
      tagline: "People analytics report",
      description:
        "Why employees leave: attrition rate by role, tenure, overtime and satisfaction, with the factors that separate leavers from stayers in the IBM HR dataset.",
      category: "Analytics",
      stack: ["Python", "Pandas", "Data Visualization"],
      image: "assets/img/art-attrition.svg",
      year: "2025",
      links: { github: "", demo: "", report: "" },
      ar: {
        title: "HR Employee Attrition",
        description:
          "ليه الموظفين بيسيبوا: نسبة التسريب حسب الوظيفة ومدة الخدمة والإضافي والرضا، والعوامل اللي بتفرّق بين اللي بيمشي واللي بيفضل.",
      },
    },
    {
      id: "next-project",
      title: "Next project",
      tagline: "In progress",
      description:
        "The next analysis is being built now. It lands here with the code, the dashboard and a walkthrough video as soon as it ships.",
      category: "In progress",
      stack: [],
      image: "assets/img/art-placeholder.svg",
      status: "in-progress",
      year: "2026",
      links: { github: "", demo: "", report: "" },
      ar: {
        title: "المشروع الجاي",
        tagline: "تحت التنفيذ",
        description: "المشروع الجديد بيتنفذ دلوقتي. هينزل هنا بالكود والداشبورد وفيديو الشرح أول ما يخلص.",
      },
    },
  ],
};
