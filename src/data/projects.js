import olistGraphic from "../assets/images/olist-grafic.jpg";
import techSisterBulk from "../assets/images/interface_teste_techsister.png";
import techSisterCertificate from "../assets/images/resultado_teste_techsister.PNG";
import cidadaniaDesktop from "../assets/images/cidadania_digital1.PNG";
import cidadaniaMobile from "../assets/images/cidadania_digital_mobile.PNG";
import casaAmoraHome from "../assets/images/casa_amora_home.PNG";

export const projects = [
  {
    number: "01",
    title: "Olist Customer Segmentation",
    category: "Dados / Análise exploratória",
    summary:
      "Análise exploratória e segmentação de clientes usando RFM: Recência, Frequência e Valor Monetário. O projeto organiza a exploração em notebooks de 01 a 04 e exporta os dados processados em clientes_rfm.csv.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
    ],
    image: olistGraphic,
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt:
      "Gráficos do projeto de análise e segmentação de clientes da Olist.",
    imageLabel: "RFM / CUSTOMER DATA",
    links: [
      {
        label: "VER REPOSITÓRIO",
        href: "https://github.com/Pechebiloski/olist-customer-segmentation",
      },
    ],
  },
  {
    number: "02",
    title: "TechSister Certificados",
    category: "Backend / Automação",
    summary:
      "Projeto para emissão e validação de certificados, com geração de PDFs e QR Codes, uso de CSV e atenção à LGPD.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Jinja2"],
    images: [
      {
        src: techSisterBulk,
        alt: "Captura da tela de emissão em lote de certificados Tech Sisters.",
        label: "EMISSÃO EM LOTE",
        width: 1436,
        height: 763,
      },
      {
        src: techSisterCertificate,
        alt: "Captura da tela de emissão individual de certificado Tech Sisters.",
        label: "CERTIFICADO INDIVIDUAL",
        width: 1440,
        height: 764,
      },
    ],
    links: [
      {
        label: "VER REPOSITÓRIO",
        href: "https://github.com/Pechebiloski/TechSister-Certificados",
      },
    ],
  },
  {
    number: "03",
    title: "Portal Cidadania e Juventude",
    category: "Frontend / Acessibilidade",
    summary:
      "Aplicação com propostas estudantis, desenvolvida com atenção à acessibilidade e à responsividade.",
    technologies: ["React", "Vite", "JavaScript", "CSS"],
    images: [
      {
        src: cidadaniaDesktop,
        alt: "Página inicial do Portal Cidadania e Juventude, com apresentação de propostas estudantis e acesso à jornada.",
        label: "PÁGINA INICIAL",
        width: 1440,
        height: 777,
      },
      {
        src: cidadaniaMobile,
        alt: "Captura da versão móvel do Portal Cidadania e Juventude.",
        label: "TELA MÓVEL",
        width: 312,
        height: 673,
      },
    ],
    links: [
      {
        label: "ABRIR DEMO",
        href: "https://portal-cidadania-juventude.vercel.app/",
      },
    ],
  },
  {
    number: "04",
    title: "Casa Amora",
    category: "Frontend / Agendamento",
    summary:
      "Projeto de agendamento desenvolvido com React e Vite.",
    technologies: ["React", "Vite"],
    image: casaAmoraHome,
    imageWidth: 1015,
    imageHeight: 677,
    imageAlt:
      "Página inicial da Casa Amora, com navegação do estúdio e chamada para agendar um atendimento.",
    imageLabel: "CASA AMORA",
    links: [
      {
        label: "VER REPOSITÓRIO",
        href: "https://github.com/Pechebiloski/casa-amora",
      },
    ],
  },
];

export const studyRepositories = [
  {
    title: "Backend Learning",
    description: "Repositório de estudos de backend.",
    href: "https://github.com/Pechebiloski/backend-learning",
  },
  {
    title: "Tech Sisters — Desafios de Código",
    description: "Respostas a desafios de código da comunidade Tech Sisters.",
    href: "https://github.com/Pechebiloski/Tech-Sisters-Challenge-my-answers-",
  },
  {
    title: "Study Projects",
    description: "Exercícios e projetos de estudo.",
    href: "https://github.com/Pechebiloski/Study-projects",
  },
];

export const professionalLinks = [
  {
    label: "GITHUB",
    href: "https://github.com/Pechebiloski",
  },
  {
    label: "LINKEDIN",
    href: "https://br.linkedin.com/in/khethlyn-pechebiloski",
  },
];
