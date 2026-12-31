
import { defineSiteConfig } from "./src/config/site";

export const siteConfig = defineSiteConfig({
  author: "Anıl Tan Aktan",
  siteUrl: "https://aniltanaktan.github.io",

  hero: {
    headline: "Computer vision and explainable, efficient deep learning",
    subheadline: "I recently completed my MSc in Computer Science and Engineering at Sabancı University, where I continue to work on various research projects. My research focuses on computer vision, deep learning architectures, and explainable and efficient AI, with particular interests in multimodal learning and visual representation learning.",
    profileImage: "/profile.png",
    profileAlt: "Anıl Tan Aktan — initials placeholder",
  },

  description: "Anıl Tan Aktan — researcher at Sabancı University focusing on computer vision, deep learning architectures, explainable AI, and efficient AI.",

  keywords: [
    "Anıl Tan Aktan",
    "Anil Tan Aktan",
    "Sabancı University",
    "Computer Vision",
    "Deep Learning",
    "Deep Learning Architectures",
    "Explainable AI",
    "Efficient AI",
    "Trustworthy AI",
    "Multimodal Learning",
    "Vision-Language Models",
    "Representation Learning",
    "Medical Image Analysis",
    "Skin Lesion Classification",
    "DermaNet",
    "Concept-Based Learning",
  ],

  affiliations: [
    {
      role: "Researcher",
      department: "Computer Science and Engineering",
      institution: "Sabancı University",
    },
  ],

  researchInterests: [
    "Computer Vision",
    "Deep Learning Architectures",
    "Explainable & Trustworthy AI",
    "Efficient AI",
    "Multimodal Learning",
    "Representation Learning",
  ],

  navLinks: [
    { href: "/about", label: "About" },
    { href: "/researches", label: "Publications" },
    { href: "/projects", label: "Projects" },
    { href: "/teaching", label: "Teaching" },
  ],

  socialLinks: [
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=3yWkk_MAAAAJ&hl=en",
      icon: "i-mdi:school",
    },
    {
      label: "GitHub",
      href: "https://github.com/aniltanaktan",
      icon: "i-mdi:github",
    },
    {
      label: "Email",
      href: "mailto:tan.aktan@sabanciuniv.edu",
      icon: "i-mdi:email-outline",
    },
  ],

  footer: {
    showProfileLinks: true,
    showAuthor: true,
  },

  pageTitles: {
    about: {
      description: "My academic background, research experience, and academic service.",
    },
    researches: {
      description: "Publications in computer vision, deep learning, and artificial intelligence.",
    },
    projects: {
      description: "Selected research and engineering projects in computer vision and deep learning.",
    },
    teaching: {
      description: "Teaching and mentoring experience at Sabancı University.",
    },
    posts: {
      description: "Research notes and academic updates.",
    },
  },

  homeBlocks: {
    hero: {
      enabled: true,
    },
    showcase: {
      enabled: true,
      title: "Selected Research Projects",
      description: "Research and open-source implementations",
    },
    publications: {
      enabled: true,
      title: "Selected Publications",
      description: "Recent peer-reviewed research",
    },
    posts: {
      enabled: false,
    },
  },
});

export default siteConfig;
