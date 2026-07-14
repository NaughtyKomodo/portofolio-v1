
export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  is_featured: boolean;
  image_url: string;
  alt_text: string;
}

export interface Service {
  service_code: string;
  title: string;
  description: string;
  price: string;
  is_popular: boolean;
  theme: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  metadata: {
    title: "Abid Faiz Saladin | Security & Systems Architecture",
    description: "Menerjemahkan logika kompleks ke dalam antarmuka yang bersih.",
    author: "Abid Faiz Saladin",
    url: "https://abidfaizsaladin.com",
  },
  links: {
    whatsapp: "https://wa.me/6282338670766",
    linkedin: "https://linkedin.com/in/abidfaizsaladin",
    email: "abidfaizsaladin@gmail.com",
    cv: "/not-found",
    defaultNotFound: "/not-found",
  },
  assets: {
    noiseBg: "https://www.transparenttextures.com/patterns/p6-dark.png",
    philosophyImage: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&q=80&w=1200",
    logo: "/logo.png",
  },
  labels: {
    viewProjects: "View Projects",
    hireMe: "Mulai Kolaborasi",
    featuredProjects: "Featured Projects",
    servicesTitle: "Layanan",
    servicesSubTitle: "Kami",
    servicesDescription: "Solusi digital end-to-end dari perancangan arsitektur hingga audit keamanan tingkat tinggi.",
    investmentStarts: "Investment Starts From",
    learnMore: "Pelajari Lebih Lanjut",
    nextUp: "Next Up",
    backToProjects: "Back to Projects",
    workWithMe: "Work with me",
    faqTitle: "Pertanyaan",
    faqSubTitle: "Umum",
    faqDescription: "Beberapa hal yang sering ditanyakan mengenai proses kerja dan kolaborasi bersama saya.",
    approach: "Pendekatan Pengembangan",
    philosophyTag: "CI/CD & SDLC",
    scopeOfWork: "Scope of Work",
    scopeOfWorkItems: ['Strategic Planning', 'System Architecture', 'UI/UX Implementation', 'Security Audit'],
    projectBrief: "Project Brief & Execution",
    contact: "Contact",
    contactMe: "Contact Me",
    letsConnect: "Let's Connect",
    footerCopyright: "© 2026 Abid Faiz Saladin — Jember / Malang",
    archiveTitle: "Arsip",
    archiveTitleItalic: "Karya",
    archiveDescription: "Sebuah koleksi momen, eksplorasi, dan dokumentasi visual dari perjalanan saya dalam membangun solusi digital. Setiap gambar mewakili cerita di balik layar—dari diskusi arsitektur hingga baris kode pertama.",
    projectDetailSummary: "Pengerjaan proyek ini difokuskan pada pemecahan masalah inti dengan efisiensi tinggi. Kami mengintegrasikan teknologi terbaru untuk memastikan hasil akhir yang tidak hanya fungsional tetapi juga memiliki daya tahan sistem yang baik.",
    projectDetailProcess: "Iterasi dilakukan secara berkala untuk menyesuaikan dengan kebutuhan pengguna akhir, menghasilkan solusi digital yang intuitif dan mudah dikelola.",
    nextProjectExplore: "Explore the next step in our journey",
    navbarRoles: ["Performant", "Secure", "Scalable"]
  }
};

export const aboutContent = {
  title: "Logika Tanpa",
  titleHighlight: "Kompromi",
  subtitle: "Keamanan Tanpa Celah.",
  quote: "Infrastruktur yang kuat tidak hanya dibangun di atas server yang cepat, tapi di atas siklus SDLC yang etis dan teruji.",
  paragraphs: [
    "Dunia digital bukan sekadar tumpukan baris kode; ia adalah infrastruktur kehidupan modern yang menuntut presisi mutlak. Bagi saya, membangun sebuah sistem dimulai dari pemahaman mendalam tentang kerentanan. Ketertarikan saya pada keamanan siber bukan hanya tentang pertahanan, melainkan tentang bagaimana menjaga integritas dan kepercayaan di tengah kompleksitas algoritma yang kian masif.",
    "Saya percaya bahwa sistem yang baik adalah sistem yang presisi dan transparan. Dalam setiap proyek—mulai dari investigasi log web server menggunakan clustering K-Means hingga pengembangan ekosistem visualisasi 360°—fokus utama saya selalu sama: bagaimana teknologi dapat melayani manusia dengan aman tanpa mengorbankan performa.",
    "Filosofi kerja saya berakar pada disiplin CI/CD. Setiap fitur, sekecil apapun, harus melewati siklus pengujian yang ketat sebelum menyentuh ranah produksi. Pengalaman saya dalam riset forensik digital mengajarkan bahwa detail terkecil dalam sebuah log bisa menjadi perbedaan antara keamanan dan bencana. Itulah mengapa saya mendedikasikan diri untuk membangun sistem yang tidak hanya fungsional, tetapi juga reliabel.",
    "Saat ini, saya terus mengeksplorasi batas antara performa backend (Rust/Axum) dan keindahan antarmuka (Next.js). Bagi saya, estetika visual adalah wajah dari sistem yang aman di baliknya. Ketika Anda melihat antarmuka yang bersih, itu adalah cerminan dari arsitektur backend yang rapi dan terlindungi.",
    "Nama saya Abid Faiz Saladin, dan saya membangun masa depan digital yang lebih aman, satu baris kode presisi dalam satu waktu."
  ]
};

export const navLinks: NavLink[] = [
  { label: "Tentang", href: "/tentang" },
  { label: "Proyek", href: "/proyek" },
  { label: "LinkedIn", href: siteConfig.links.linkedin },
];

export const heroContent = {
  title: "Keamanan siber dan\nsistem presisi yang\nmengutamakan etika.",
  description: "Abid Faiz Saladin fokus membangun infrastruktur digital yang aman, reliabel, dan transparan bagi masa depan.",
  hireMeLink: siteConfig.links.whatsapp,
};

export const philosophyContent = {
  title: "Mementingkan CI/CD\n& siklus SDLC yang presisi.",
  description: "Layaknya membangun fondasi yang kokoh, setiap baris kode selalu melewati proses pengujian terotomasi hingga siap masuk ke ranah produksi, meminimalisir eror dan meningkatkan skalabilitas.",
  linkText: "Pelajari alur kerja saya",
  linkHref: siteConfig.links.defaultNotFound,
  imageUrl: siteConfig.assets.philosophyImage
};

export const notFoundContent = {
  code: "404",
  title: '"Waduh, nyasar ke dimensi mana nih?"',
  description: "Halaman yang kamu cari sepertinya sedang ikut healing atau mungkin belum sempat saya koding karena ketiduran. Sistem kami sudah mencoba memanggil seluruh tim pencari, tapi hasilnya nihil.",
  buttonText: "Balik ke Realita",
  underConstruction: "Under Construction",
  quote: '"Scroll Tiktok sana, tarik napas, lalu klik tombol hitam di atas."',
  diagnostics: {
    label: "System Diagnostics:",
    errorType: "DIMENSIONAL_SHIFT_404",
    reason: "PAGE_IS_HAVING_COFFEE",
    coordinates: "LOST_IN_SERVER_RACK"
  }
};

export interface Skill {
  name: string;
  icon: string;
}

export const skillsLine1: Skill[] = [
  { name: "Kubernetes", icon: "/skills/kubernetes.svg" },
  { name: "Jenkins", icon: "/skills/jenkins.svg" },
  { name: "Next.js", icon: "/skills/nextdotjs.svg" },
  { name: "Nginx", icon: "/skills/nginx.svg" },
  { name: "Docker", icon: "/skills/docker.svg" },
  { name: "Go", icon: "/skills/go.svg" },
  { name: "Python", icon: "/skills/python.svg" },
  { name: "Rust", icon: "/skills/rust.svg" },
  { name: "PostgreSQL", icon: "/skills/postgresql.svg" },
  { name: "Redis", icon: "/skills/redis.svg" },
  { name: "React", icon: "/skills/react.svg" },
  { name: "Tailwind CSS", icon: "/skills/tailwindcss.svg" },
  { name: "Git", icon: "/skills/git.svg" },
  { name: "Linux", icon: "/skills/linux.svg" },
  { name: "AWS", icon: "/skills/aws.svg" },
  { name: "Java", icon: "/skills/java.svg" },
  { name: "Unity", icon: "/skills/unity.svg" },
  { name: "Cloudflare", icon: "/skills/cloudflare.svg" },
  { name: "HTML5", icon: "/skills/html5.svg" },
  { name: "CSS3", icon: "/skills/css3.svg" },
  { name: "Server", icon: "/skills/server.svg" },
  { name: "Laravel", icon: "/skills/laravel.svg" },
  { name: "Node.js", icon: "/skills/node.svg" },
];

export const skillsMarquee = [...skillsLine1, ...skillsLine1];

// Replaced by API calls, but keeping exports to avoid breakages during migration
export const featuredProjects: Project[] = [];
export const services: Service[] = [];
export const projectListItems: Project[] = [];

export const footerContent = {
  title: "Abid Faiz Saladin.",
  description: "Menerjemahkan logika kompleks ke dalam antarmuka yang bersih.",
  email: "abidfaizsaladin@gmail.com",
  location: "Jember / Malang, Indonesia",
  year: 2026,
  socials: [
    { label: "LinkedIn", href: siteConfig.links.linkedin },
    { label: "CV", href: siteConfig.links.cv }
  ]
};

export const faqs: FAQItem[] = [
  {
    question: "Apakah Anda menerima proyek freelance?",
    answer: "Ya, saya terbuka untuk kolaborasi proyek freelance maupun kontrak jangka panjang. Fokus saya adalah pada pengembangan sistem yang presisi, aman, dan memiliki performa tinggi."
  },
  {
    question: "Berapa lama waktu pengerjaan sebuah website?",
    answer: "Waktu pengerjaan sangat bervariasi tergantung kompleksitas. Landing page sederhana biasanya memakan waktu 1-2 minggu, sementara sistem dashboard enterprise bisa memakan waktu 4-8 minggu."
  },
  {
    question: "Teknologi apa yang paling sering Anda gunakan?",
    answer: "Stack utama saya saat ini adalah Rust (Axum) untuk performa backend, Next.js untuk frontend, dan infrastruktur cloud berbasis Kubernetes/GitOps untuk skalabilitas."
  },
  {
    question: "Bagaimana proses pembayaran proyek?",
    answer: "Proses standar saya biasanya menggunakan skema termin: DP di awal untuk booking slot, dan pelunasan setelah proyek selesai atau sesuai milestone yang disepakati bersama."
  },
  {
    question: "Apakah website yang dibuat sudah termasuk optimasi SEO?",
    answer: "Tentu. Setiap baris kode yang saya tulis selalu mengedepankan SEO best practices, performa (Core Web Vitals), dan aksesibilitas untuk memastikan visibilitas maksimal di mesin pencari."
  }
];
