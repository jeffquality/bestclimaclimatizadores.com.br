// src/data/produtos.js
import produto1 from "src/assets/produtos-externa/1.png";
import produto2 from "src/assets/produtos-externa/2.png";
import produto3 from "src/assets/produtos-externa/3.png";
import produto4 from "src/assets/produtos-externa/4.png";
import produto5 from "src/assets/produtos-externa/5.png";
import produto6 from "src/assets/produtos-externa/6.png";
import produto7 from "src/assets/produtos-externa/7.png";
import produto8 from "src/assets/produtos-externa/8.png";
import produto9 from "src/assets/produtos-externa/9.png";
import tb251 from "src/assets/tb25/1.png";
import tb252 from "src/assets/tb25/2.png";
import tb253 from "src/assets/tb25/3.png";
import tb254 from "src/assets/tb25/4.png";
import tb201 from "src/assets/tb20/1.png";
import tb202 from "src/assets/tb20/2.png";
import tb203 from "src/assets/tb20/3.png";
import tb204 from "src/assets/tb20/4.png";
import tb301 from "src/assets/tb30/1.png";
import tb302 from "src/assets/tb30/2.png";
import tb303 from "src/assets/tb30/3.png";
import tb601 from "src/assets/tb60/1.png";
import tb602 from "src/assets/tb60/2.png";
import tb603 from "src/assets/tb60/3.png";
import tb604 from "src/assets/tb60/4.png";
import p1 from "src/assets/7p/1.png";
import p2 from "src/assets/7p/2.png";
import p3 from "src/assets/7p/3.png";
import p4 from "src/assets/7p/4.png";
import tb1 from "src/assets/tb10p/1.png";
import tb2 from "src/assets/tb10p/2.png";
import tb3 from "src/assets/tb10p/3.png";
import tb4 from "src/assets/tb10p/4.png";
import pen1 from "src/assets/14p/1.png";
import pen2 from "src/assets/14p/2.png";
import pen3 from "src/assets/14p/3.png";
import pen4 from "src/assets/14p/4.png";
import turbo1 from "src/assets/turbo/1.png";
import turbo2 from "src/assets/turbo/2.png";
import turbo3 from "src/assets/turbo/3.png";
import turbo4 from "src/assets/turbo/4.png";
import bc1 from "src/assets/bc/1.png";
import bc2 from "src/assets/bc/2.png";
import bc3 from "src/assets/bc/3.png";
import bc4 from "src/assets/bc/4.png";

export const produtos = [
  {
    slug: "climatizador-industrial-bc-tb-75",
    nome: "Climatizador Industrial BC TB-7.5",
    categoria: "Climatizadores",
    imagemExterna: produto1, // <--- AQUI! Foto da vitrine
    galeria: [bc1, bc2, bc3, bc4],
    descricao: "Perfeito para salas menores e ambientes específicos, o TB-7,5 oferece climatização contínua com baixo consumo de energia e reservatório de 25 litros. Compacto, prático e eficiente, é a solução ideal para quem busca conforto térmico com economia.",
    especificacoes: [
      { nome: "Vazão de Ar", valor: "7.500 M" },
      { nome: "Reservatório", valor: "60 litros" },
      { nome: "Potência", valor: "180w" },
      { nome: "Área de cobertura", valor: "70/110 M" },
      { nome: "Voltagem", valor: "220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: " 8/10 L/h" },
      { nome: "Dimensão", valor: "900x900x900 mm 35 kg" },
    ],
    legendaBotao: "Tomada NBR 14136, (Padrão Brasil) "
  },
    {
      slug: "climatizador-semi-industrial-tb-25",
    nome: "Climatizador Semi Industrial TB-25 Big Tank",
    categoria: "Climatizadores",
    imagemExterna: produto2, // <--- AQUI! Foto da vitrine
    galeria: [tb251, tb252, tb253, tb254],
    descricao: "O TB-25 Big Tank é a escolha ideal para ambientes de médio porte que exigem alta performance. Com reservatório de 300 litros, grande vazão de ar e baixo consumo de energia, garante climatização eficiente e melhora a qualidade do ar.",
    especificacoes: [
      { nome: "Vazão de Ar", valor: "25.000 M³/h" },
      { nome: "Reservatório", valor: "100 litros" },
      { nome: "Potência", valor: "1.5 Kw – 2.0 Cv" },
      { nome: "Área de cobertura", valor: "150/220 M³" },
      { nome: "Voltagem", valor: "220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: " 25/30 L/h" },
      { nome: "Dimensão", valor: "1.20×1.20×2.13 mm 75 kg" },
    ],
    legendaBotao: "Tomada NBR 14136, (Padrão Brasil) "
  },
  {
    slug: "climatizador-industrial-tb-20",
    nome: "Climatizador Industrial TB-20",
    categoria: "Climatizadores",
    imagemExterna: produto3, // <--- AQUI! Foto da vitrine
    galeria: [tb201, tb202, tb203, tb204],
    descricao: "Desenvolvido para ambientes de médio porte, o TB-20 oferece alta vazão de ar, baixo consumo de energia e excelente desempenho. A escolha certa para quem busca conforto térmico e economia em um único equipamento.",
    especificacoes: [
      { nome: "Vazão de Ar", valor: "20.000 M³/h" },
      { nome: "Reservatório", valor: "40 litros" },
      { nome: "Potência", valor: "1.5 Kw - 2.0 CV" },
      { nome: "Área de cobertura", valor: "150/200 M²" },
      { nome: "Voltagem", valor: "220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "15/20 L/h" },
      { nome: "Dimensão", valor: "1080x1080x980 mm60 kg" }
    ],
    legendaBotao: "Controle inteligente <strong class='text-[#48D1CC]'>com painel digital</strong>"
  },
  {
    slug: "climatizador-industrial-tb-30",
    nome: "Climatizador Industrial TB-30",
    categoria: "Climatizadores",
    imagemExterna: produto4, // <--- AQUI! Foto da vitrine
    galeria: [tb301, tb302, tb303],
    especificacoes: [
      { nome: "Vazão de Ar", valor: "30.000 M³/h" },
      { nome: "Reservatório", valor: "45 litros" },
      { nome: "Potência", valor: "3.0 Kw - 4.0 CV" },
      { nome: "Área de cobertura", valor: "250/300 M³" },
      { nome: "Voltagem", valor: "220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "18/25 L/h" },
      { nome: "Dimensão", valor: "1180x1180x1120 mm 90 kg" }
    ],
    descricao: "Projetado para garantir climatização uniforme em galpões, indústrias e academias, o TB-30 oferece alta eficiência energética com baixo consumo de água e energia. A solução ideal para quem busca desempenho, economia e conforto térmico em grandes ambientes.",
    legendaBotao: "Controle inteligente <strong class='text-[#48D1CC]'>com painel digital</strong>"
  },
  {
    slug: "climatizador-industrial-tb-60",
    nome: "Climatizador Industrial TB-60",
    categoria: "Climatizadores",
    imagemExterna: produto5, // <--- AQUI! Foto da vitrine
    galeria: [tb601, tb602, tb603, tb604],
    especificacoes: [
      { nome: "Vazão de Ar", valor: "60.000 M³/h" },
      { nome: "Reservatório", valor: "90 litros" },
      { nome: "Potência", valor: "4.0 Kw – 5.5 Cv" },
      { nome: "Área de cobertura", valor: "400/600 M²" },
      { nome: "Voltagem", valor: "220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "20/30 L/h" },
      { nome: "Dimensão", valor: "1541×1541×1475 mm 135 kg" }
    ],
    descricao: "O Climatizador TB-60 da TecnoBrisa é ideal para grandes ambientes, oferecendo alta vazão de ar, baixo consumo de energia e excelente eficiência térmica. Conheça o TB-60 e proporcione mais conforto e economia para o seu espaço",
    legendaBotao: "Controle inteligente <strong class='text-[#48D1CC]'>com painel digital</strong>"
  },
  {
    slug: "climatizador-portatil-tb-7p-light-analogico",
    nome: "Climatizador Portátil TB-7P Light Analógico",
    categoria: "Climatizadores",
    imagemExterna: produto6, // <--- AQUI! Foto da vitrine
    galeria: [p1, p2, p3, p4],
    especificacoes: [
      { nome: "Vazão de Ar", valor: "7.000 M³/h" },
      { nome: "Reservatório", valor: "65 litros" },
      { nome: "Potência", valor: "250 W" },
      { nome: "Área de cobertura", valor: "40/60 M²" },
      { nome: "Voltagem", valor: "110V ou 220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "4/6 L/h" },
      { nome: "Dimensão", valor: "1260x680x425 mm 25 kg" }
    ],
    descricao: "O climatizador portátil TB-7P Light Analógico da TecnoBrisa é ideal para ambientes compactos como residências, salas comerciais e espaços de convivência. Com sistema evaporativo, maior capacidade de reservatório e baixo consumo de energia, é a opção perfeita para quem busca climatização eficiente com mobilidade.",
    legendaBotao: "Tomada NBR 14136, (Padrão Brasil) x"
  },
  {
    slug: "climatizador-portatil-tb-10p-analogico",
    nome: "Climatizador Portátil TB-10P Analógico",
    categoria: "Climatizadores",
    imagemExterna: produto7, // <--- AQUI! Foto da vitrine
    galeria: [tb1, tb2, tb3, tb4],
    especificacoes: [
      { nome: "Vazão de Ar", valor: "1.000 M³" },
      { nome: "Reservatório", valor: "100 litros" },
      { nome: "Potência", valor: "330w" },
      { nome: "Área de cobertura", valor: "40/60 M²" },
      { nome: "Voltagem", valor: "110V ou 220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "4/8 L/h" },
      { nome: "Dimensão", valor: "1290×730×520 mm 35 kg" }
    ],
    descricao: "Climatizador portátil TB-10P Analógico da TecnoBrisa: ideal para ambientes amplos que exigem alta performance na ventilação. Com sistema evaporativo, vazão de arde 10.000 m³/h, reservatório de 100 litros e baixo consumo de energia, oferece climatização potente, econômica e sustentável com total mobilidade.",
    legendaBotao: "Tomada NBR 14136, (Padrão Brasil)"
  },
  {
    slug: "climatizador-portatil-tb-14p-double",
    nome: "Climatizador Portátil TB-14P Double",
    categoria: "Climatizadores",
    imagemExterna: produto8, // <--- AQUI! Foto da vitrine
    galeria: [pen1, pen2, pen3, pen4],
    especificacoes: [
      { nome: "Vazão de Ar", valor: "14.000 M³/h" },
      { nome: "Reservatório", valor: "80 litros" },
      { nome: "Potência", valor: "500w" },
      { nome: "Área de cobertura", valor: "80/100 M²" },
      { nome: "Voltagem", valor: "110V ou 220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "3/6 L/h" },
      { nome: "Dimensão", valor: "2050×680×420 mm 35 kg" }
    ],
    descricao: "O Climatizador portátil TB-14 Double da TecnoBrisa é ideal para grandes ambientes como salões, residências e áreas comerciais. Com sistema de dupla climatização, oferece potência, eficiência e baixo consumo de energia. Design robusto e fácil de transportar. Experimente conforto em dobro com o climatizador portátil TB-14 Double.",
    legendaBotao: "Tomada NBR 14136, (Padrão Brasil)"
  },
  {
    slug: "climatizador-semi-industrial-tb-10-turbo",
    nome: "Climatizador Semi Industrial TB-10 turbo",
    categoria: "Climatizadores",
    imagemExterna: produto9, // <--- AQUI! Foto da vitrine
    galeria: [turbo1, turbo2, turbo3, turbo4],
     especificacoes: [
      { nome: "Vazão de Ar", valor: "10.000 M³/h" },
      { nome: "Reservatório", valor: "70 litros" },
      { nome: "Potência", valor: "750w -1.0 Cv" },
      { nome: "Área de cobertura", valor: "15/30 M²" },
      { nome: "Voltagem", valor: "220V" },
      { nome: "Material", valor: "PP 100% virgem" },
      { nome: "Consumo de água", valor: "10/15 L/h" },
      { nome: "Dimensão", valor: "720x720x2180 mm 35 kg" }
    ],
    descricao: "O TB-10 Turbo é ideal para lojas, escritórios, academias e pequenos galpões. Com reservatório de 70 litros, vazão de ar de 10.000 m³/h e baixo consumo de água e energia, garante eficiência e conforto para o seu ambiente.",
    legendaBotao: "Tomada NBR 14136, (Padrão Brasil)"
  }
];