/* ==========================================================================
   i18n.js — English / Persian copy for the portfolio
   Keys map to elements via [data-i18n="key"] / [data-i18n-placeholder="key"]
   ========================================================================== */
const I18N = {
  en: {
    skip_link: "Skip to content",

    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_github: "GitHub",
    nav_learning: "Learning",
    nav_contact: "Contact",

    status_available: "Available for work",

    hero_title: "Backend Developer | FastAPI Developer",
    hero_intro: "Passionate Python developer focused on building scalable APIs, backend systems, and modern web applications. Currently expanding my expertise into full-stack development.",
    hero_cta_github: "View GitHub",
    hero_cta_projects: "View Projects",

    about_title: "About Me",
    about_text: "I'm a backend developer who thinks in endpoints, schemas, and system boundaries. My day-to-day is Python and FastAPI — designing REST APIs, modeling data with SQLAlchemy, and shipping services that hold up under real traffic. I care about clean architecture, secure authentication, and code that's easy to reason about six months later. Lately I've been pushing past the API layer into full-stack territory, learning how the interfaces that consume my endpoints actually get built.",
    about_tag_1: "API Design",
    about_tag_2: "Backend Architecture",
    about_tag_3: "Continuous Learning",
    about_tag_4: "Modern Web",

    skills_title: "Skills",
    skills_lede: "Resource usage across the stack I work in daily.",
    skills_backend: "Backend",
    skills_frontend: "Frontend",
    skills_devops: "DevOps & Tools",

    projects_title: "Featured Projects",
    project_1_desc: "A modern REST API featuring authentication, role-based access control, posts, comments, categories, tags, bookmarks, and production-ready architecture.",
    project_2_title: "Linux System Monitor",
    project_2_desc: "A lightweight Linux system monitoring tool that displays system resource usage and performance metrics.",
    project_view_code: "View code",

    github_title: "GitHub",
    github_bio_fallback: "Backend developer building with Python & FastAPI.",
    github_repos: "repositories",
    github_followers: "followers",
    github_following: "following",
    github_view_profile: "View Profile",

    learning_title: "Learning Journey",
    learning_lede: "Currently in the queue:",
    queue_status: "in_progress",
    learning_fullstack: "Full-Stack Development",
    learning_systemdesign: "Advanced System Design",

    contact_title: "Let's build something reliable",
    contact_lede: "Have an API, a backend, or a full product to build? I'd like to hear about it.",
    contact_name: "Name",
    contact_email: "Email",
    contact_message: "Message",
    contact_send: "Send Message",
    contact_sent: "Message queued — thanks, I'll reply soon.",
    contact_aside_note: "Response status you can expect: 200 OK, usually within a day or two.",

    footer_note: "Built with Python, FastAPI, and a bit of JavaScript.",
    footer_top: "Back to top"
  },

  fa: {
    skip_link: "رفتن به محتوا",

    nav_about: "درباره من",
    nav_skills: "مهارت‌ها",
    nav_projects: "پروژه‌ها",
    nav_github: "گیت‌هاب",
    nav_learning: "یادگیری",
    nav_contact: "تماس",

    status_available: "آماده همکاری",

    hero_title: "توسعه‌دهنده بک‌اند | توسعه‌دهنده FastAPI",
    hero_intro: "توسعه‌دهنده‌ای علاقه‌مند به پایتون که بر ساخت APIهای مقیاس‌پذیر، سیستم‌های بک‌اند و اپلیکیشن‌های وب مدرن تمرکز دارد. در حال حاضر مهارت‌های خود را به سمت توسعه فول‌استک گسترش می‌دهم.",
    hero_cta_github: "مشاهده گیت‌هاب",
    hero_cta_projects: "مشاهده پروژه‌ها",

    about_title: "درباره من",
    about_text: "من یک توسعه‌دهنده بک‌اند هستم که به زبان اندپوینت‌ها، اسکیماها و مرزهای سیستم فکر می‌کنم. کار روزمره‌ام پایتون و FastAPI است؛ طراحی APIهای REST، مدل‌سازی داده با SQLAlchemy، و ساخت سرویس‌هایی که در ترافیک واقعی هم پایدار می‌مانند. به معماری تمیز، احراز هویت امن، و کدی که شش ماه بعد هم قابل‌فهم باشد اهمیت می‌دهم. این روزها فراتر از لایه API قدم گذاشته‌ام و در حال یادگیری ساخت رابط‌هایی هستم که از این اندپوینت‌ها استفاده می‌کنند.",
    about_tag_1: "طراحی API",
    about_tag_2: "معماری بک‌اند",
    about_tag_3: "یادگیری مستمر",
    about_tag_4: "وب مدرن",

    skills_title: "مهارت‌ها",
    skills_lede: "میزان تسلط در بخش‌های مختلف استکی که هر روز با آن کار می‌کنم.",
    skills_backend: "بک‌اند",
    skills_frontend: "فرانت‌اند",
    skills_devops: "ابزار و DevOps",

    projects_title: "پروژه‌های منتخب",
    project_1_desc: "یک REST API مدرن با احراز هویت، کنترل دسترسی مبتنی بر نقش، پست‌ها، کامنت‌ها، دسته‌بندی‌ها، تگ‌ها، نشان‌ها و معماری آماده برای تولید.",
    project_2_title: "مانیتور سیستم لینوکس",
    project_2_desc: "ابزاری سبک برای مانیتورینگ سیستم لینوکس که میزان مصرف منابع و معیارهای عملکرد را نمایش می‌دهد.",
    project_view_code: "مشاهده کد",

    github_title: "گیت‌هاب",
    github_bio_fallback: "توسعه‌دهنده بک‌اند، کدنویسی با پایتون و FastAPI.",
    github_repos: "مخزن",
    github_followers: "دنبال‌کننده",
    github_following: "دنبال‌شونده",
    github_view_profile: "مشاهده پروفایل",

    learning_title: "مسیر یادگیری",
    learning_lede: "در حال حاضر در صف یادگیری:",
    queue_status: "در حال انجام",
    learning_fullstack: "توسعه فول‌استک",
    learning_systemdesign: "طراحی سیستم‌های پیشرفته",

    contact_title: "بیایید چیزی قابل‌اعتماد بسازیم",
    contact_lede: "یک API، یک بک‌اند یا یک محصول کامل برای ساخت دارید؟ خوشحال می‌شوم بشنوم.",
    contact_name: "نام",
    contact_email: "ایمیل",
    contact_message: "پیام",
    contact_send: "ارسال پیام",
    contact_sent: "پیام شما ثبت شد — به‌زودی پاسخ می‌دهم.",
    contact_aside_note: "وضعیتی که می‌توانید انتظار داشته باشید: 200 OK، معمولاً ظرف یکی دو روز.",

    footer_note: "ساخته‌شده با پایتون، FastAPI و کمی جاوااسکریپت.",
    footer_top: "بازگشت به بالا"
  }
};
