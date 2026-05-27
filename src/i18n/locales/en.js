import muriloPic from "../../Assets/murilo3m.png";
import awsCCP from "../../Assets/aws-ccp.png";
import awsCDP from "../../Assets/aws-cda.png";
import githubFoundations from "../../Assets/github-foundations.png";

const en = {
  meta: {
    title: "Murilo Maldonado Mendes - Software Engineer",
    description:
      "Welcome to Murilo Maldonado's portfolio website. I'm Murilo Maldonado Mendes, a passionate software developer showcasing my projects, skills, and experience.",
    ogTitle: "Murilo Maldonado Mendes - Portfolio",
    ogDescription:
      "Welcome to my portfolio website. Explore my projects, skills, and professional experience.",
    structuredJobTitle: "Software Engineer",
    structuredDescription:
      "Portfolio website of Murilo Maldonado Mendes, Software Engineer. Projects, skills, experience, and contact information.",
  },
  header: {
    brand: "Murilo Maldonado Mendes",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    certifications: "Certifications",
    contact: "Contact",
    resume: "Resume",
    toggleMenu: "Toggle menu",
    toggleTheme: "Toggle theme",
    toggleLanguage: "Change language",
  },
  profile: {
    name: "Murilo Maldonado Mendes",
    titles: [
      "Software Engineer",
      "AI Solutions Explorer",
      "Games 🎮 | Basketball 🏀 | Fitness 💪",
    ],
    bio: [
      "I build scalable, maintainable applications using Java, Spring Boot, Angular, TypeScript, Docker, and Cloud.",
      "From designing robust backend services and APIs to creating intuitive frontends and managing cloud infrastructure, I deliver solutions that combine performance, reliability, and efficiency.",
      "Passionate about solving complex problems, optimizing workflows, and building high-quality software in fast-paced, collaborative environments. Always ready to take on new challenges and make an impact.",
    ],
    image: muriloPic,
    social: {
      email: "murilomaldonadom@gmail.com",
      linkedin:
        "https://www.linkedin.com/in/murilo-maldonado-mendes-31480a98/",
      github: "https://github.com/murilo3m",
      instagram: "https://www.instagram.com/murilomaldonadom/",
    },
  },
  experience: {
    title: "Work Experience",
    items: [
      {
        title: "Senior Software Engineer",
        company: "Cruzeiro do Sul Educacional S/A",
        period: "July 2022 - Present",
        bullets: [
          "Architected and developed microservices and APIs for internal and external use.",
          "Built and maintained user interfaces for professors and students using Angular.",
          "Collaborated in the digital transformation initiative to modernize educational systems in Brazil.",
          "Mentored junior and mid-level software engineers, promoting best coding practices.",
          "Tech stack: Java, Spring Boot, RabbitMQ, Kafka, Oracle, PostgreSQL, Angular.",
        ],
      },
      {
        title: "Data Engineer",
        company: "Cruzeiro do Sul Educacional S/A",
        period: "August 2021 - July 2022",
        bullets: [
          "Developed and maintained scalable data pipelines to support analytical and operational needs.",
          "Promoted a data-driven culture across multiple teams and departments.",
          "Integrated internal and external systems for unified data processing.",
          "Tech stack: Python, Databricks, Google Cloud Platform (GCP), Apache Spark, Power BI.",
        ],
      },
      {
        title: "Software Engineer",
        company: "Cruzeiro do Sul Educacional S/A",
        period: "July 2018 - October 2021",
        bullets: [
          "Analyzed and developed academic and financial systems using Java and Angular.",
          "Developed reports using MySQL, Oracle, and iReport.",
          "Created and optimized database routines, procedures, views, and triggers (Oracle PL/SQL).",
          "Tech stack: Java, JSF, PrimeFaces, Spring, HTML, CSS, JavaScript, Angular, Oracle.",
        ],
      },
      {
        title: "Full-stack Developer",
        company: "Irroba Plataforma de E-commerce",
        period: "September 2015 - June 2018",
        bullets: [
          "Designed and developed APIs for e-commerce platform integrations (PHP, Laravel, Lumen).",
          "Developed hybrid mobile applications with Ionic 3 and Angular 4.",
          "Built internal modules and tools to enhance platform functionality.",
          "Developed integrations with major Marketplaces (CNOVA, B2W, Netshoes, GFG, MercadoLivre) and ERPs (Tiny, Bling).",
          "Tech stack: PHP, Laravel, Lumen, Ionic 3, Angular 4, MySQL, MariaDB, MongoDB, JavaScript, jQuery.",
        ],
      },
      {
        title: "Internship Trainee",
        company: "Irroba Plataforma de E-commerce",
        period: "September 2014 - August 2015",
        bullets: [
          "Provided user support and troubleshooting for internal systems.",
          "Assisted in web development using HTML, CSS, JavaScript, jQuery, PHP, and MySQL.",
          "Researched and implemented new technologies to improve system performance.",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    periodLabel: "Period:",
    details: "Details",
    viewCode: "View Code",
    liveDemo: "Live Demo",
    closeDialog: "Close dialog",
    detailsAriaLabel: (title) => `View details for ${title}`,
    items: [
      {
        title: "Personal Portfolio (murilo3m.github.io)",
        period: "2024 - Present",
        bullets: [
          "Developed a personal portfolio website to showcase professional experience, projects, and achievements in an interactive and modern way.",
          "Fully responsive design with smooth navigation, animations, and optimized UX performance.",
          "Dynamic integration with GitHub API to display repositories, statistics, and contact links in real time.",
          "Hosted on GitHub Pages with automated CI/CD using GitHub Actions for seamless deployment.",
        ],
        links: {
          code: "https://github.com/murilo3m/murilo3m.github.io",
          demo: "https://murilo3m.github.io/",
        },
        tags: ["HTML", "CSS", "JavaScript", "GitHub Pages", "CI/CD"],
      },
      {
        title: "Go Study Projects (FullCycle Postgraduate Program)",
        period: "2023 - 2024",
        bullets: [
          "Built dozens of Go (Golang) scripts and microprojects as part of the Software Architecture specialization at FullCycle.",
          "Explored advanced topics like concurrency with goroutines, channels, and inter-service communication.",
          "Developed APIs, CLI tools, and modular microservices following Clean Architecture and SOLID principles.",
          "Implemented unit and integration tests to ensure robustness, scalability, and code quality.",
        ],
        links: {
          code: "https://github.com/murilo3m/pos-go-fullcycle",
          demo: null,
        },
        tags: [
          "Go",
          "Microservices",
          "Clean Architecture",
          "Concurrency",
          "Docker",
        ],
      },
      {
        title: "Video Maker Bot (Pre-AI Era Automation)",
        period: "2020",
        bullets: [
          "Created an automated video generation bot combining text, images, and background audio — built before the popularization of LLMs and generative AI.",
          "Automated content sourcing, script creation, and video rendering using custom Node.js scripts.",
          "Modular architecture integrating multiple external APIs (YouTube, Google Search, etc.).",
          "Served as an early exploration into multimedia automation and programmatic video editing.",
        ],
        links: {
          code: "https://github.com/murilo3m/video-maker",
          demo: null,
        },
        tags: ["Node.js", "Automation", "Video Processing", "JavaScript", "APIs"],
      },
    ],
  },
  skills: {
    title: "Technical Skills",
    categories: [
      {
        title: "Frontend Technologies",
        items: [
          { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
          { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
          { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
          { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
          { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
        ],
      },
      {
        title: "Backend Technologies",
        items: [
          { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
          { name: "Spring", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
          { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
          { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
          { name: "Go", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" },
          { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        ],
      },
      {
        title: "Databases",
        items: [
          { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
          { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
          { name: "Oracle", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg" },
        ],
      },
      {
        title: "Cloud & DevOps",
        items: [
          { name: "Amazon Web Services (AWS)", icon: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
          { name: "Google Cloud Platform (GCP)", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
        ],
      },
      {
        title: "Developer Tools",
        items: [
          { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
          { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
          { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
          { name: "IntelliJ IDEA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg" },
          { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        ],
      },
    ],
  },
  education: {
    title: "Education",
    skillsLabel: "Skills:",
    items: [
      {
        degree: "Postgraduate Lato Sensu in Java Applied Engineering",
        institution: "UNIPDS",
        period: "October 2025 - October 2026",
        skills:
          "Java · Spring Framework · Quarkus · React.js · Retrieval-Augmented Generation (RAG)",
      },
      {
        degree: "Postgraduate Lato Sensu in Go Expert",
        institution: "Full Cycle",
        period: "May 2024 - September 2025",
        skills: "Go Programming Language · Solution Architecture",
      },
      {
        degree: "MBA in Data Analysis with BI and Big Data",
        institution: "Cruzeiro do Sul Virtual",
        period: "2021 - 2022",
      },
      {
        degree: "Bachelor’s Degree in Information Systems",
        institution: "Uni-FACEF",
        period: "2014 - 2017",
      },
    ],
  },
  certifications: {
    title: "Certifications",
    items: [
      {
        icon: "aws",
        name: "AWS Certified Developer - Associate",
        issuer: "Amazon Web Services",
        period: "September 2024 - September 2027",
        link: "https://www.credly.com/badges/7db7a116-798b-4143-b5d3-4bc650ccc019/linked_in_profile",
        image: awsCDP,
      },
      {
        icon: "aws",
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        period: "May 2023 - September 2027",
        link: "https://www.credly.com/badges/ec72467a-91a3-4a89-9551-e2ad94ed9327/linked_in_profile",
        image: awsCCP,
      },
      {
        icon: "github",
        name: "GitHub Foundations",
        issuer: "GitHub",
        period: "May 2025 - March 2028",
        link: "https://www.credly.com/badges/20576d85-9b88-464f-acc6-ccfbaf247027/linked_in_profile",
        image: githubFoundations,
      },
    ],
  },
  contact: {
    title: "Contact Me",
    heading: "Get In Touch",
    description:
      "Feel free to contact me for any work or suggestions below.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    messagePlaceholder: "Your message",
    send: "Send Message",
    sending: "Sending...",
    success: "Thank you for your message! I will get back to you soon.",
    error:
      "Sorry, there was an error sending your message. Please try again later.",
  },
  footer: {
    tagline:
      "Building scalable, high-performance apps — turning complex problems into real solutions.",
    linksTitle: "Links",
    connectTitle: "Connect",
    copyright: "All rights reserved.",
  },
};

export default en;
