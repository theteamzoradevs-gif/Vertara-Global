/** Public About-page practitioners — single source for UI + chatbot retrieval. */
export type Practitioner = {
  name: string;
  role: string;
  bio: string;
  bullets?: string[];
  image?: string;
  imagePosition?: string;
  initials: string;
  linkedin?: string;
};

export const practitionersTeam: Practitioner[] = [
  {
    name: "Neha Chauhan",
    role: "Co-Founder",
    initials: "NC",
    bio: "Neha is an architect and corporate real estate leader with over two decades of experience across workplace strategy, portfolio management, infrastructure delivery and business transformation. As Co-Founder of Vertara Global, she drives GCC strategy, establishment and operational enablement, integrating real estate, workplace experience and change management to deliver scalable business solutions.",
    image: "/teams/Neha.jpeg",
    imagePosition: "object-[center_20%]",
    linkedin: "https://www.linkedin.com/in/nehachauhan82?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Sugandha Agarwal",
    role: "Practice Lead – HR & Human Capital",
    initials: "SA",
    bio: "Sugandha is a seasoned HR leader with over 21 years of global experience across organisations including Goldman Sachs, KKR, Infosys and CIP Fund Solutions. At Vertara Global, she leads the HR & Human Capital practice, specialising in talent strategy, leadership hiring, workforce planning, organisational design and HR transformation. She enables global organisations to establish and scale their GCCs in India through sustainable people strategies and high-performing teams.",
    image: "/teams/Sugandha.png",
    imagePosition: "object-center",
  },
  {
    name: "Saurabh Agarwal",
    role: "Cybersecurity Expert",
    initials: "SA",
    bio: "Saurabh supports Vertara Global’s cybersecurity advisory capabilities, focusing on information security, cyber resilience, risk management and security governance. He enables organisations to establish secure, resilient and compliant digital ecosystems for their Global Capability Centres.",
    image: "/teams/Saurabh.jpeg",
    imagePosition: "object-[center_20%]",
    linkedin: "https://www.linkedin.com/in/saurabhagarwalinfosec?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Sonia Mewari",
    role: "Practice Lead – AI & Digital Transformation",
    initials: "SM",
    bio: "Sonia leads Vertara Global’s AI & Digital Transformation practice, focusing on enterprise transformation, AI adoption, intelligent automation and digital enablement. She helps organisations build technology-led, AI-native GCCs that drive innovation, operational efficiency and sustainable business value.",
    image: "/teams/Sonia.png",
    imagePosition: "object-center",
  },
  {
    name: "Erica Chapman",
    role: "Strategic Client Relations – Americas",
    initials: "EC",
    bio: "Erica leads strategic client relations across the Americas for Vertara Global, focusing on business development, strategic partnerships and client engagement. She connects global enterprises with India’s GCC ecosystem, facilitating market entry, capability expansion and long-term business partnerships.",
    image: "/teams/Erica.png",
    imagePosition: "object-[center_25%]",
    linkedin: "https://www.linkedin.com/in/ericajchapman?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];
