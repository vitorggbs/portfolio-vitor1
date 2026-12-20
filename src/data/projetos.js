import imgFarmaCerta from "../assets/farmacerta.png";
import imgSiteNamorados from "../assets/site-namorados.png";
import imgContasEmDia from "../assets/contas-em-dia.png";

export const projetos = [
  {
    numero: "01 / 03",
    categoria: "SISTEMA WEB",
    titulo: "FarmaCerta",
    descricao:
      "Sistema de gestão de estoque, vendas, recibos e diferentes perfis de acesso para farmácias.",
    link: "https://github.com/vitorggbs/farmacia",
    ariaLabel: "Abrir FarmaCerta",
    imagem: imgFarmaCerta,
    alt: "Dashboard do sistema FarmaCerta",
    classeExtra: "project-lavender",
    tecnologias: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
  },
  {
    numero: "02 / 03",
    categoria: "EXPERIÊNCIA WEB",
    titulo: "Site dos Namorados",
    descricao:
      "Página interativa criada para contar uma história pessoal por meio de elementos visuais e animações.",
    link: "https://github.com/vitorggbs/sitenamorados",
    ariaLabel: "Abrir Site dos Namorados",
    imagem: imgSiteNamorados,
    alt: "Tela Nossa Galáxia do Site dos Namorados",
    classeExtra: "project-peach",
    tecnologias: ["HTML", "CSS", "JavaScript"],
  },
  {
    numero: "03 / 03",
    categoria: "APLICAÇÃO DESKTOP",
    titulo: "Contas em Dia",
    descricao:
      "Programa de controle de contas a pagar e a receber, com registro de pagamentos e relatórios mensais para pequenos negócios.",
    link: "https://github.com/vitorggbs/contas-em-dia",
    ariaLabel: "Abrir repositório do Contas em Dia",
    imagem: imgContasEmDia,
    alt: "Interface do Contas em Dia com contas, contatos e relatório mensal",
    classeExtra: "project-mint project-contas",
    tecnologias: ["Python", "Tkinter", "SQLite", "MVP"],
  },
];
