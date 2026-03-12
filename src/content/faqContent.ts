import { config } from "../data/config";
import type { FaqSection } from "src/schemas/faq";

export const faqContent: FaqSection = {
  tag: "FAQ",
  title: "Dúvidas Frequentes",
  description: "Se ainda ficar com alguma dúvida, fale com a gente. Nossa equipe de especialistas está pronta para atender a sua indústria.",
  questions: [
    {
      question: "Qual a diferença entre climatizador industrial e climatizador residencial?",
      response: "O climatizador industrial é projetado para grandes ambientes, com alta vazão de ar e maior capacidade de resfriamento, enquanto o climatizador residencial é mais compacto, ideal para casas, apartamentos e pequenos espaços."
    },
    {
      question: "Climatizadores realmente reduzem a temperatura do ambiente?",
      response: "Sim. Os climatizadores utilizam o processo de evaporação da água para reduzir a temperatura do ar, proporcionando sensação térmica mais agradável e ar constantemente renovado."
    },
    {
      question: "Qual o consumo de energia de um climatizador em comparação ao ar-condicionado?",
      response: "O consumo de energia de um climatizador é significativamente menor do que o de um ar-condicionado, tornando-se uma opção mais econômica para uso contínuo, tanto em ambientes industriais quanto residenciais."
    },
    {
      question: "Climatizadores industriais funcionam em ambientes fechados?",
      response: "Os climatizadores industriais funcionam melhor em ambientes com circulação de ar, como galpões e áreas amplas, pois dependem da troca de ar para garantir eficiência e conforto térmico."
    },
    {
      question: "A manutenção dos climatizadores é complexa?",
      response: "Não. A manutenção é simples e consiste basicamente na limpeza do reservatório de água, filtros e painéis evaporativos, garantindo eficiência e longa vida útil do equipamento."
    },
  ]
};
