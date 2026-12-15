export const profile = {
  name: "Manish Bhuva",
  title: "Senior Full-Stack Developer | Technical Lead",
  tagline:
    "14 years building PHP-based web applications — Laravel, CodeIgniter and Yii2 backends, REST APIs, and Magento 2, Shopify and WordPress storefronts — from first requirement to production support.",
  location: "India",
  email: "manish.bhuvait@gmail.com",
  phone: "+91 94288 89935",
  resumeUrl: `${import.meta.env.BASE_URL}Manish_Bhuva_Resume.pdf`,
  social: {
    github: "https://github.com/manishpg83",
    linkedin: "https://www.linkedin.com/in/magentoexpert1/",
  },
};

// Rotated by the typing animation in the hero.
export const roles = [
  "Senior Full-Stack Developer",
  "Technical Lead",
  "Laravel & PHP Expert",
  "Magento 2 Specialist",
  "Shopify & WordPress Developer",
  "REST API Developer",
];

// Eyebrow label, heading and subtitle shown at the top of each section.
export const sectionIntros = {
  about: {
    eyebrow: "About Me",
    title: "Turning requirements into maintainable software",
    subtitle: "14 years of building, upgrading and supporting production web applications.",
  },
  skills: {
    eyebrow: "Skills",
    title: "Technologies I work with",
    subtitle: "The stack I choose from to fit each problem — not the other way round.",
  },
  highlights: {
    eyebrow: "Highlights",
    title: "Track record",
    subtitle: "What 14 years of hands-on delivery looks like.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Featured work",
    subtitle: "Live client platforms across Laravel, CodeIgniter, Magento, WordPress, and Shopify.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something together",
    subtitle: "Have a project in mind or just want to say hi? My inbox is always open.",
  },
};

export const stats = [
  { label: "Years of Experience", value: "14" },
  { label: "Projects Contributed To", value: "40+" },
  { label: "Selected Live Projects", value: "14" },
  { label: "Platforms: Laravel, Django, Shopify, WordPress, Magento", value: "5" },
];

export const about = {
  paragraphs: [
    "I'm a senior software developer and technical lead with 14 years of hands-on experience, contributing to more than 40 projects along the way.",
    "My core is PHP-based application development — Laravel, CodeIgniter and Yii2 — along with database design, e-commerce, REST API integrations, legacy system upgrades and production support.",
    "I design and build backend modules, database logic and REST APIs for web and mobile applications, and integrate third-party services such as Stripe, PayPal, Razorpay, Klaviyo and Google Maps.",
    "Beyond the code, I translate client requirements into technical solutions, coordinate implementation, testing and releases, and mentor developers toward maintainable, documented architecture.",
    "I hold a Master of Computer Applications (MCA) from Saurashtra University (2004–2007).",
  ],
};

export const skills = [
  {
    category: "Backend & APIs",
    items: ["PHP", "Laravel", "CodeIgniter", "Yii/Yii2", "Node.js", "Python/Django", "RESTful APIs", "MVC"],
  },
  {
    category: "Frontend",
    items: ["JavaScript", "React.js", "Vue.js", "AngularJS", "Tailwind CSS", "Bootstrap", "HTML", "CSS"],
  },
  {
    category: "E-commerce & CMS",
    items: ["Magento 2", "Shopify", "WordPress", "Elementor", "Bagisto", "Joomla"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & Integrations",
    items: ["AWS (EC2, S3, RDS, Route 53)", "Linux", "Apache", "Stripe", "PayPal", "Razorpay", "Klaviyo", "Google Maps & Meet APIs"],
  },
  {
    category: "Tools & Practices",
    items: ["Git", "Docker", "CI/CD", "Code Review", "Technical Documentation", "Agile Delivery"],
  },
  {
    category: "Leadership",
    items: ["Requirements Analysis", "Release Coordination", "Client Coordination", "Developer Mentoring"],
  },
];

export const highlights = [
  { title: "14 Years of Hands-On Experience", detail: "PHP application development, database design and production support." },
  { title: "40+ Projects Contributed To", detail: "Commerce, marketplace, HR, property and membership platforms." },
  { title: "E-commerce & Marketplaces", detail: "Magento 2, Shopify, WordPress and multi-vendor Bagisto marketplaces." },
  { title: "REST APIs & Integrations", detail: "APIs for web and mobile apps; Stripe, PayPal, Razorpay, Klaviyo and Google Maps." },
  { title: "Legacy System Upgrades", detail: "Framework and PHP runtime upgrades that keep existing business functionality intact." },
  { title: "Technical Leadership & Mentoring", detail: "Turning requirements into solutions, coordinating releases and mentoring developers." },
];

// Selected projects from the 2026 resume, grouped by platform.
export const projectGroups = [
  {
    category: "PHP / Laravel",
    items: [
      {
        name: "Celergen Swiss",
        description: "Integrated commerce and operational modules covering inventory, warehouses, orders, invoices, customer records and reporting.",
        tech: ["Laravel","Livewire", "Bootstrap", "jQuery", "PHP", "MySQL"],
        link: "https://celergenswiss.com/",
      },
      {
        name: "Khello",
        description: "Family-focused marketplace for buying and selling pre-owned children's products.",
        tech: ["Laravel", "Livewire", "Bootstrap", "jQuery", "PHP", "MySQL"],
        link: "https://khello.co.in/",
      },
      {
        name: "NC Health Hub",
        description: "Online doctor consultations, appointment booking and home lab tests.",
        tech: ["Laravel", "Node.js", "Android"],
        link: "https://www.nchealthhub.com/",
      },
      {
        name: "Fornebu Pizza",
        description: "Upgraded the legacy framework and PHP runtime while retaining existing business functionality.",
        tech: ["CodeIgniter", "PHP", "MySQL"],
        link: "https://fornebupizza.no/",
      },
    ],
  },
  {
    category: "Python / Django",
    items: [
      {
        name: "NewHom",
        description: "Multi-role property platform with listings, visitor reviews, virtual tours and Google Meet scheduling.",
        tech: ["Django", "Python", "PostgreSQL"],
        link: "https://newhom.in/",
      },
    ],
  },
  {
    category: "Node.js / JavaScript",
    items: [
      {
        name: "iRemember",
        description: "Web app and APIs for a medication-reminder product (talking pill cap and companion app) used by patients, families and doctors.",
        tech: ["Node.js", "AngularJS", "REST APIs", "MongoDB", "HTML", "CSS", "JavaScript"],
        link: "https://getiremember.com/",
      },
    ],
  },
  {
    category: "Shopify",
    items: [
      {
        name: "MYK GO",
        description: "Store configuration, custom theme and module development, and client-specific enhancements.",
        tech: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
        link: "https://myk-go.com/",
      },
      {
        name: "Ledtronix",
        description: "Shopify storefront for a retailer known for professional service from purchase to delivery, with low-cost shipping on every order.",
        tech: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
        link: "https://ledtronix.co.za/",
      },
    ],
  },
  {
    category: "WordPress",
    items: [
      {
        name: "Dr. Weiss",
        description: "Personalized music playlists, saved content for authenticated users, user map functionality and page enhancements.",
        tech: ["WordPress", "PHP", "JavaScript", "HTML", "CSS","Plugins"],
        link: "https://drweiss.com/",
      },
      {
        name: "Digital Alchemy",
        description: "Website development using supplied visual assets and infographics, with ongoing support.",
        tech: ["WordPress", "Elementor", "PHP", "JavaScript", "HTML", "CSS"],
        link: "https://digialch.com/",
      },
    ],
  },
  {
    category: "Magento",
    items: [
      {
        name: "ShopDAP",
        description: "Website maintenance and resolution of design issues for an automotive parts store.",
        tech: ["Magento 2"],
        link: "https://www.shopdap.com/",
      },
      {
        name: "Crew Outfitters",
        description: "Product display and banner slider module integration for an aviation apparel retailer.",
        tech: ["Magento", "PHP", "JavaScript", "HTML", "CSS"],
        link: "https://crewoutfitters.com/",
      },
    ],
  },
  {
    category: "Web Design",
    items: [
      {
        name: "Wellra Juicer",
        description: "Design Figma-to-web implementation, Klaviyo email marketing integration and Stripe payment functionality.",
        tech: ["Figma", "Klaviyo", "Stripe", "HTML", "CSS", "JavaScript", "PHP"],
        link: "https://wellrajuicer.com/",
      },
      {
        name: "Swiss Caviar Lieri",
        description: "Migrated a custom PHP website to a modern Laravel and Livewire e-commerce platform, with a full redesign and an end-to-end order processing system built for performance, scalability and a better user experience.",
        tech: ["Laravel", "Livewire", "PHP", "MySQL", "Bootstrap", "jQuery"],
        link: "https://swisscaviarlieri.com/",
      },
    ],
  },
];
