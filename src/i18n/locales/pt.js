import muriloPic from "../../Assets/murilo3m.png";
import awsCCP from "../../Assets/aws-ccp.png";
import awsCDP from "../../Assets/aws-cda.png";
import githubFoundations from "../../Assets/github-foundations.png";

const pt = {
  meta: {
    title: "Murilo Maldonado Mendes - Engenheiro de Software",
    description:
      "Bem-vindo ao portfólio de Murilo Maldonado. Sou Murilo Maldonado Mendes, um desenvolvedor de software apaixonado apresentando meus projetos, habilidades e experiências.",
    ogTitle: "Murilo Maldonado Mendes - Portfólio",
    ogDescription:
      "Bem-vindo ao meu portfólio. Explore meus projetos, habilidades e experiência profissional.",
    structuredJobTitle: "Engenheiro de Software",
    structuredDescription:
      "Site de portfólio de Murilo Maldonado Mendes, Engenheiro de Software. Projetos, habilidades, experiência e informações de contato.",
  },
  header: {
    brand: "Murilo Maldonado Mendes",
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    skills: "Habilidades",
    education: "Formação",
    certifications: "Certificações",
    contact: "Contato",
    resume: "Currículo",
    toggleMenu: "Abrir menu",
    toggleTheme: "Alternar tema",
    toggleLanguage: "Alterar idioma",
  },
  profile: {
    name: "Murilo Maldonado Mendes",
    titles: [
      "Engenheiro de Software",
      "Explorador de Soluções com IA",
      "Games 🎮 | Basquete 🏀 | Fitness 💪",
    ],
    bio: [
      "Construo aplicações escaláveis, resilientes e de fácil manutenção utilizando Java, Spring Boot, Angular, TypeScript, Docker e soluções em Cloud." +
      "Atuo desde a modelagem de serviços backend e desenvolvimento de APIs robustas até a criação de interfaces intuitivas e gestão de infraestrutura, entregando soluções que equilibram performance, confiabilidade e eficiência." +
      "Minha paixão por resolver problemas complexos, otimizar processos e desenvolver software de alta qualidade em ambientes colaborativos e dinâmicos, sempre buscando gerar impacto por meio da tecnologia.",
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
    title: "Experiência Profissional",
    items: [
      {
        title: "Engenheiro de Software Sênior",
        company: "Cruzeiro do Sul Educacional S/A",
        period: "Julho de 2022 - Atual",
        bullets: [
          "Arquitetei e desenvolvi microsserviços e APIs para uso interno e externo.",
          "Construí e mantive interfaces de usuário para professores e alunos utilizando Angular.",
          "Colaborei na iniciativa de transformação digital para modernizar sistemas educacionais no Brasil.",
          "Atuei como mentor de engenheiros de software juniores e plenos, promovendo boas práticas de desenvolvimento.",
          "Stack: Java, Spring Boot, RabbitMQ, Kafka, Oracle, PostgreSQL, Angular.",
        ],
      },
      {
        title: "Engenheiro de Dados",
        company: "Cruzeiro do Sul Educacional S/A",
        period: "Agosto de 2021 - Julho de 2022",
        bullets: [
          "Desenvolvi e mantive pipelines de dados escaláveis para atender demandas analíticas e operacionais.",
          "Promovi uma cultura orientada a dados em diversas equipes e departamentos.",
          "Integrei sistemas internos e externos para processamento unificado de dados.",
          "Stack: Python, Databricks, Google Cloud Platform (GCP), Apache Spark, Power BI.",
        ],
      },
      {
        title: "Engenheiro de Software",
        company: "Cruzeiro do Sul Educacional S/A",
        period: "Julho de 2018 - Outubro de 2021",
        bullets: [
          "Analisei e desenvolvi sistemas acadêmicos e financeiros utilizando Java e Angular.",
          "Desenvolvi relatórios com MySQL, Oracle e iReport.",
          "Criei e otimizei rotinas, procedures, views e triggers de banco de dados (Oracle PL/SQL).",
          "Stack: Java, JSF, PrimeFaces, Spring, HTML, CSS, JavaScript, Angular, Oracle.",
        ],
      },
      {
        title: "Desenvolvedor Full-stack",
        company: "Irroba Plataforma de E-commerce",
        period: "Setembro de 2015 - Junho de 2018",
        bullets: [
          "Projetei e desenvolvi APIs para integrações da plataforma de e-commerce (PHP, Laravel, Lumen).",
          "Desenvolvi aplicações mobile híbridas com Ionic 3 e Angular 4.",
          "Construí módulos internos e ferramentas para ampliar as funcionalidades da plataforma.",
          "Desenvolvi integrações com os principais Marketplaces (CNOVA, B2W, Netshoes, GFG, MercadoLivre) e ERPs (Tiny, Bling).",
          "Stack: PHP, Laravel, Lumen, Ionic 3, Angular 4, MySQL, MariaDB, MongoDB, JavaScript, jQuery.",
        ],
      },
      {
        title: "Estagiário",
        company: "Irroba Plataforma de E-commerce",
        period: "Setembro de 2014 - Agosto de 2015",
        bullets: [
          "Prestei suporte aos usuários e atuei na resolução de problemas em sistemas internos.",
          "Auxiliei no desenvolvimento web usando HTML, CSS, JavaScript, jQuery, PHP e MySQL.",
          "Pesquisei e implementei novas tecnologias para melhorar a performance dos sistemas.",
        ],
      },
    ],
  },
  projects: {
    title: "Projetos",
    periodLabel: "Período:",
    details: "Detalhes",
    viewCode: "Ver Código",
    liveDemo: "Demo",
    closeDialog: "Fechar diálogo",
    detailsAriaLabel: (title) => `Ver detalhes de ${title}`,
    items: [
      {
        title: "Portfólio Pessoal (murilo3m.github.io)",
        period: "2024 - Atual",
        bullets: [
          "Desenvolvi um portfólio pessoal para apresentar experiência profissional, projetos e conquistas de forma interativa e moderna.",
          "Design totalmente responsivo com navegação fluida, animações e desempenho otimizado de UX.",
          "Integração dinâmica com a API do GitHub para exibir repositórios, estatísticas e links de contato em tempo real.",
          "Hospedado no GitHub Pages com CI/CD automatizado via GitHub Actions para deploy contínuo.",
        ],
        links: {
          code: "https://github.com/murilo3m/murilo3m.github.io",
          demo: "https://murilo3m.github.io/",
        },
        tags: ["HTML", "CSS", "JavaScript", "GitHub Pages", "CI/CD"],
      },
      {
        title: "Projetos de Estudo em Go (Pós FullCycle)",
        period: "2023 - 2024",
        bullets: [
          "Desenvolvi dezenas de scripts e microprojetos em Go (Golang) como parte da especialização em Arquitetura de Software da FullCycle.",
          "Explorei tópicos avançados como concorrência com goroutines, channels e comunicação entre serviços.",
          "Desenvolvi APIs, ferramentas de CLI e microsserviços modulares seguindo Clean Architecture e princípios SOLID.",
          "Implementei testes unitários e de integração para garantir robustez, escalabilidade e qualidade do código.",
        ],
        links: {
          code: "https://github.com/murilo3m/pos-go-fullcycle",
          demo: null,
        },
        tags: [
          "Go",
          "Microsserviços",
          "Clean Architecture",
          "Concorrência",
          "Docker",
        ],
      },
      {
        title: "Video Maker Bot (Automação Pré-IA)",
        period: "2020",
        bullets: [
          "Criei um bot automatizado de geração de vídeos combinando texto, imagens e áudio de fundo — construído antes da popularização dos LLMs e IA generativa.",
          "Automatizei a coleta de conteúdo, criação de roteiros e renderização de vídeos com scripts customizados em Node.js.",
          "Arquitetura modular integrando múltiplas APIs externas (YouTube, Google Search, etc.).",
          "Serviu como exploração inicial em automação multimídia e edição programática de vídeos.",
        ],
        links: {
          code: "https://github.com/murilo3m/video-maker",
          demo: null,
        },
        tags: ["Node.js", "Automação", "Processamento de Vídeo", "JavaScript", "APIs"],
      },
    ],
  },
  skills: {
    title: "Habilidades Técnicas",
    categories: [
      {
        title: "Tecnologias de Frontend",
        items: [
          { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
          { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
          { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
          { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
          { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
        ],
      },
      {
        title: "Tecnologias de Backend",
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
        title: "Bancos de Dados",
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
        title: "Ferramentas de Desenvolvimento",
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
    title: "Formação",
    skillsLabel: "Habilidades:",
    items: [
      {
        degree: "Pós-Graduação Lato Sensu em Engenharia Aplicada com Java",
        institution: "UNIPDS",
        period: "Outubro de 2025 - Outubro de 2026",
        skills:
          "Java · Spring Framework · Quarkus · React.js · Retrieval-Augmented Generation (RAG)",
      },
      {
        degree: "Pós-Graduação Lato Sensu em Go Expert",
        institution: "Full Cycle",
        period: "Maio de 2024 - Setembro de 2025",
        skills: "Linguagem de Programação Go · Arquitetura de Soluções",
      },
      {
        degree: "MBA em Análise de Dados com BI e Big Data",
        institution: "Cruzeiro do Sul Virtual",
        period: "2021 - 2022",
      },
      {
        degree: "Bacharelado em Sistemas de Informação",
        institution: "Uni-FACEF",
        period: "2014 - 2017",
      },
    ],
  },
  certifications: {
    title: "Certificações",
    items: [
      {
        icon: "aws",
        name: "AWS Certified Developer - Associate",
        issuer: "Amazon Web Services",
        period: "Setembro de 2024 - Setembro de 2027",
        link: "https://www.credly.com/badges/7db7a116-798b-4143-b5d3-4bc650ccc019/linked_in_profile",
        image: awsCDP,
      },
      {
        icon: "aws",
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        period: "Maio de 2023 - Setembro de 2027",
        link: "https://www.credly.com/badges/ec72467a-91a3-4a89-9551-e2ad94ed9327/linked_in_profile",
        image: awsCCP,
      },
      {
        icon: "github",
        name: "GitHub Foundations",
        issuer: "GitHub",
        period: "Maio de 2025 - Março de 2028",
        link: "https://www.credly.com/badges/20576d85-9b88-464f-acc6-ccfbaf247027/linked_in_profile",
        image: githubFoundations,
      },
    ],
  },
  contact: {
    title: "Fale Comigo",
    heading: "Entre em Contato",
    description:
      "Sinta-se à vontade para entrar em contato sobre oportunidades ou sugestões.",
    nameLabel: "Nome",
    emailLabel: "E-mail",
    messageLabel: "Mensagem",
    namePlaceholder: "Seu nome",
    emailPlaceholder: "Seu e-mail",
    messagePlaceholder: "Sua mensagem",
    send: "Enviar Mensagem",
    sending: "Enviando...",
    success: "Obrigado pela mensagem! Retornarei o contato em breve.",
    error:
      "Desculpe, ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.",
  },
  footer: {
    tagline:
      "Construindo aplicações escaláveis e de alta performance — transformando problemas complexos em soluções reais.",
    linksTitle: "Links",
    connectTitle: "Conecte-se",
    copyright: "Todos os direitos reservados.",
  },
};

export default pt;
