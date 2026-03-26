export type BlogSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  updatedAt: string;
  intro: string[];
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "implante-dentario-quando-e-indicado",
    title: "Implante dentário: quando é indicado?",
    excerpt:
      "Entenda os sinais de perda dentária, os exames mais importantes e como o planejamento certo melhora previsibilidade e estética.",
    updatedAt: "Atualizado em março de 2026",
    intro: [
      "Perder um ou mais dentes afeta mastigação, fala, confiança e até a saúde óssea da região. O implante dentário é uma alternativa moderna para repor a raiz do dente e sustentar uma coroa com aparência natural.",
      "Nem todo caso precisa ser tratado da mesma forma. A indicação correta depende de avaliação clínica, exames de imagem e objetivos estéticos e funcionais de cada pessoa.",
    ],
    sections: [
      {
        title: "Quando considerar o implante dentário",
        paragraphs: [
          "O implante costuma ser indicado para quem perdeu um dente, vários dentes ou precisa estabilizar prótese total. O objetivo principal é devolver função mastigatória com conforto e segurança.",
          "Em muitos casos, também há ganho estético importante, pois a reposição evita afundamento do perfil facial causado por perda óssea progressiva.",
        ],
        bullets: [
          "Perda dentária recente por fratura, cárie extensa ou trauma",
          "Dente com prognóstico ruim e necessidade de extração",
          "Dificuldade para mastigar alimentos mais firmes",
          "Insegurança com prótese removível que machuca ou desloca",
          "Desejo de solução fixa e mais próxima do dente natural",
        ],
      },
      {
        title: "Como é feito o planejamento",
        paragraphs: [
          "Antes da cirurgia, a equipe analisa gengiva, osso, mordida e histórico de saúde geral. A tomografia é essencial para medir volume ósseo e posicionar o implante com precisão.",
          "Também é definido se será possível carga imediata, se haverá necessidade de enxerto ósseo e qual material protético traz melhor resultado para o seu sorriso.",
        ],
      },
      {
        title: "Etapas do tratamento",
        paragraphs: [
          "O fluxo pode variar, mas geralmente inclui avaliação inicial, extração quando necessária, instalação do implante, período de osseointegração e confecção da coroa definitiva.",
          "Em situações selecionadas, é possível realizar protocolos acelerados, desde que haja estabilidade primária adequada e controle da oclusão.",
        ],
        bullets: [
          "Consulta e planejamento digital",
          "Cirurgia guiada ou convencional com anestesia local",
          "Acompanhamento de cicatrização",
          "Moldagem digital e instalação da prótese",
          "Revisões periódicas para manutenção",
        ],
      },
      {
        title: "Cuidados que aumentam a durabilidade",
        paragraphs: [
          "Implante não é um tratamento de uso único e esquecimento. A longevidade depende de higiene diária, consultas de revisão e controle de fatores como bruxismo e tabagismo.",
          "Quando o paciente segue protocolo de manutenção, os resultados costumam ser estáveis por muitos anos.",
        ],
        bullets: [
          "Escovação completa após refeições",
          "Uso de fio, escova interdental ou passa-fio",
          "Limpeza profissional em intervalos recomendados",
          "Placa para dormir em casos de bruxismo",
          "Redução de cigarro e controle de doenças sistêmicas",
        ],
      },
    ],
  },
  {
    slug: "alinhadores-ou-aparelho-fixo-qual-escolher",
    title: "Alinhadores ou aparelho fixo: qual escolher?",
    excerpt:
      "Compare indicações, rotina, previsibilidade e custo-benefício para escolher o tratamento ortodôntico ideal para seu objetivo.",
    updatedAt: "Atualizado em março de 2026",
    intro: [
      "Alinhar os dentes vai além de estética. O tratamento ortodôntico melhora distribuição de força, facilita higienização e ajuda no equilíbrio da mordida.",
      "A decisão entre alinhadores transparentes e aparelho fixo deve considerar complexidade do caso, disciplina de uso, estilo de vida e expectativa de prazo.",
    ],
    sections: [
      {
        title: "O que define a melhor opção",
        paragraphs: [
          "Nao existe resposta única. A melhor técnica e aquela que entrega resultado previsível para o seu nivel de complexidade com boa adesão no dia a dia.",
          "Durante a consulta, o ortodontista avalia espaço, giro de dentes, mordida, perfil facial e histórico de tratamentos anteriores.",
        ],
        bullets: [
          "Grau de apinhamento e desalinhamento",
          "Necessidade de movimentos mais complexos",
          "Perfil de disciplina para uso contínuo",
          "Objetivo estético no período de tratamento",
          "Orçamento e prioridades do paciente",
        ],
      },
      {
        title: "Quando os alinhadores se destacam",
        paragraphs: [
          "Os alinhadores são discretos, removíveis e costumam trazer conforto maior em comparação ao aparelho tradicional. Para muitos adultos, isso melhora adesão e rotina social.",
          "Como podem ser removidos para comer e escovar, a higienização tende a ser mais simples. Em contrapartida, exigem uso diário rigoroso para funcionar bem.",
        ],
        bullets: [
          "Estética mais discreta no trabalho e eventos",
          "Menor atrito em lábios e bochechas",
          "Facilidade para higiene oral",
          "Planejamento digital com simulação de etapas",
        ],
      },
      {
        title: "Quando o aparelho fixo e mais indicado",
        paragraphs: [
          "Em casos mais complexos, o aparelho fixo pode oferecer controle biomecânico superior. Ele permanece ativo o tempo todo, sem depender da disciplina de retirada e recolocação.",
          "Também pode ser escolhido por questões de custo inicial, dependendo do plano de tratamento definido para o caso.",
        ],
        bullets: [
          "Movimentos ortodônticos mais exigentes",
          "Casos com necessidade de ajustes frequentes",
          "Pacientes com baixa previsibilidade de uso dos alinhadores",
          "Bom custo-benefício em determinadas indicações",
        ],
      },
      {
        title: "Como tomar a decisão com segurança",
        paragraphs: [
          "Leve para a consulta suas prioridades: prazo, estética, conforto, investimento e rotina. Com isso, o plano fica personalizado e com metas claras.",
          "A decisão ideal combina técnica adequada e constância no acompanhamento. Resultado bom depende tanto do método quanto da colaboração do paciente.",
        ],
      },
    ],
  },
  {
    slug: "como-manter-o-clareamento-por-mais-tempo",
    title: "Como manter o clareamento por mais tempo",
    excerpt:
      "Veja os cuidados nas primeiras semanas e a rotina de manutenção para preservar brilho, uniformidade e saúde bucal após o clareamento.",
    updatedAt: "Atualizado em março de 2026",
    intro: [
      "O clareamento dental pode transformar o sorriso rapidamente, mas a duração do resultado depende muito dos cuidados depois do procedimento.",
      "Com orientações simples e rotina consistente, é possível manter a tonalidade por mais tempo sem comprometer esmalte e gengiva.",
    ],
    sections: [
      {
        title: "Primeiras 48 horas: fase mais crítica",
        paragraphs: [
          "Logo após o clareamento, os dentes ficam mais permeáveis a pigmentos. Esse período exige disciplina para evitar recidiva precoce da cor.",
          "O foco é reduzir contato com alimentos e bebidas altamente pigmentados e seguir as orientações passadas em consulta.",
        ],
        bullets: [
          "Evite café, vinho tinto, chá preto, açaí e refrigerante escuro",
          "Prefira alimentos claros e de baixa pigmentação",
          "Não fume no período inicial",
          "Mantenha hidratação adequada para favorecer saliva protetora",
        ],
      },
      {
        title: "Rotina diária para manter o brilho",
        paragraphs: [
          "A manutenção começa na higiene. Escovação correta, fio dental e limpeza de língua ajudam a reduzir placa e manchas superficiais.",
          "Produtos abrasivos em excesso podem desgastar o esmalte. O ideal é usar os itens indicados para o seu caso, sem exagero na frequência.",
        ],
        bullets: [
          "Escove os dentes após refeições principais",
          "Use fio dental diariamente",
          "Evite cremes dentais muito abrasivos sem orientação",
          "Considere enxaguante sem corantes fortes",
        ],
      },
      {
        title: "Fatores que aceleram escurecimento",
        paragraphs: [
          "Alguns hábitos aumentam chance de perda de brilho em menos tempo. Identificar esses gatilhos ajuda a prolongar resultado sem retrabalho precoce.",
          "A boa notícia é que pequenas mudanças de comportamento costumam trazer impacto visível ao longo dos meses.",
        ],
        bullets: [
          "Consumo diário e frequente de bebidas escuras",
          "Tabagismo ativo",
          "Higiene irregular antes de dormir",
          "Falta de revisão profissional",
        ],
      },
      {
        title: "Quando fazer manutenção no consultório",
        paragraphs: [
          "Dependendo da dieta, da idade e do tom inicial, pode ser interessante fazer retoques periódicos orientados pelo dentista.",
          "A frequência de manutenção é individual. Em vez de repetir procedimentos por conta própria, o ideal é revisar clinicamente para proteger esmalte e sensibilidade.",
        ],
      },
    ],
  },
  {
    slug: "facetas-de-porcelana-vale-a-pena",
    title: "Facetas de porcelana: quando valem a pena?",
    excerpt:
      "Descubra quem pode se beneficiar, quais exames sao importantes e como manter o resultado estético por muitos anos.",
    updatedAt: "Atualizado em março de 2026",
    intro: [
      "As facetas de porcelana são lâminas finas cimentadas sobre a parte visível do dente para corrigir forma, cor, tamanho e pequenas assimetrias.",
      "O resultado pode ser bastante natural quando o planejamento respeita o desenho facial, a mordida e os limites biológicos de cada paciente.",
    ],
    sections: [
      {
        title: "Quando as facetas podem ser indicadas",
        paragraphs: [
          "As facetas costumam ser indicadas para casos de manchas profundas resistentes ao clareamento, pequenas fraturas, diastemas e desgaste dental moderado.",
          "Também podem ser alternativas para harmonizar proporções do sorriso sem recorrer a tratamentos mais longos quando a oclusão permite.",
        ],
        bullets: [
          "Manchas que não respondem bem ao clareamento",
          "Desgaste de bordas incisais",
          "Fechamento de pequenos espaços entre dentes",
          "Ajuste de formato e simetria do sorriso",
          "Reconstrução estética com alta previsibilidade",
        ],
      },
      {
        title: "Exames e planejamento antes de iniciar",
        paragraphs: [
          "O planejamento inclui fotos, análise oclusal, escaneamento digital e teste de proporções. Em muitos casos é feito um mockup para o paciente visualizar o resultado antes do procedimento definitivo.",
          "Essa etapa reduz retrabalho, melhora comunicação e aumenta previsibilidade funcional e estética.",
        ],
      },
      {
        title: "Facetas x lentes de contato dental",
        paragraphs: [
          "Embora os termos sejam usados como sinônimos, existe diferença de espessura e indicação clínica. Nem todo caso pode receber lâminas ultrafinas.",
          "A decisão depende de cor original do dente, posição dental, necessidade de ajuste de forma e expectativa de durabilidade.",
        ],
        bullets: [
          "Lâminas ultrafinas para correções mais conservadoras",
          "Facetas convencionais para maior poder de máscara",
          "Escolha baseada em exame clínico e não apenas em tendência",
        ],
      },
      {
        title: "Cuidados para aumentar longevidade",
        paragraphs: [
          "Porcelana é resistente, mas exige manutenção. Bruxismo, mordida desbalanceada e hábitos parafuncionais podem reduzir vida útil se não forem controlados.",
          "Com revisões periódicas e higiene correta, as facetas tendem a manter brilho e estabilidade por muitos anos.",
        ],
        bullets: [
          "Evitar abrir embalagens com os dentes",
          "Usar placa noturna se houver bruxismo",
          "Fazer limpezas profissionais e revisões regulares",
          "Manter rotina de higiene oral completa",
        ],
      },
    ],
  },
  {
    slug: "tratamento-de-canal-doi-mitos-e-verdades",
    title: "Tratamento de canal doi? Mitos e verdades",
    excerpt:
      "Entenda quando o canal é necessário, como é feito e por que a dor geralmente melhora após o tratamento adequado.",
    updatedAt: "Atualizado em março de 2026",
    intro: [
      "O tratamento de canal ainda gera medo por causa de experiências antigas e informações desatualizadas. Hoje, com anestesia e técnica correta, o procedimento tende a ser controlado e seguro.",
      "Na maioria dos casos, o canal não é a causa da dor. Ele é justamente a solução para interromper infecção pulpar e aliviar sintomas.",
    ],
    sections: [
      {
        title: "Quando o canal é indicado",
        paragraphs: [
          "A indicação ocorre quando a polpa dental está inflamada ou infeccionada, geralmente por cárie profunda, trinca, trauma ou restaurações extensas antigas.",
          "Sem tratamento, a infecção pode evoluir para abscesso, dor intensa e comprometimento da estrutura dental.",
        ],
        bullets: [
          "Dor espontânea e latejante",
          "Sensibilidade prolongada ao quente e frio",
          "Inchaço local ou fístula na gengiva",
          "Escurecimento do dente após trauma",
          "Lesão periapical identificada em radiografia",
        ],
      },
      {
        title: "Como funciona o procedimento",
        paragraphs: [
          "Após anestesia local, o dentista remove o tecido comprometido, descontamina os canais e preenche o espaço com material biocompatível para selamento.",
          "Dependendo do caso, o tratamento pode ser concluído em uma ou mais sessões, sempre com controle clínico e radiográfico.",
        ],
      },
      {
        title: "Canal dói durante ou depois?",
        paragraphs: [
          "Durante o procedimento, a anestesia reduz desconforto de forma importante. No pós-operatório, pode haver sensibilidade temporária por alguns dias.",
          "Dor persistente não é regra e deve ser reavaliada para ajustar oclusão, medicação ou investigar causas associadas.",
        ],
        bullets: [
          "Anestesia moderna melhora experiência do paciente",
          "Sensibilidade leve no pós-operatório é relativamente comum",
          "Sinais intensos ou prolongados exigem retorno imediato",
        ],
      },
      {
        title: "Depois do canal: restauração e proteção",
        paragraphs: [
          "Concluir o canal é apenas parte da reabilitação. O dente precisa ser restaurado adequadamente para evitar fratura e reinfecção.",
          "Em alguns casos, o uso de pino e coroa é indicado para recuperar resistência funcional.",
        ],
      },
    ],
  },
  {
    slug: "bruxismo-como-identificar-e-tratar",
    title: "Bruxismo: como identificar e tratar",
    excerpt:
      "Saiba reconhecer sinais de apertamento, proteger dentes e reduzir dores de cabeça e mandíbula com plano individualizado.",
    updatedAt: "Atualizado em março de 2026",
    intro: [
      "Bruxismo é o hábito involuntário de ranger ou apertar os dentes, podendo ocorrer durante o sono ou em vigília. O problema pode sobrecarregar dentes, músculos e articulação temporomandibular.",
      "Quanto mais cedo o diagnóstico, maior a chance de controlar sintomas e prevenir desgastes irreversíveis.",
    ],
    sections: [
      {
        title: "Principais sinais de alerta",
        paragraphs: [
          "Muitos pacientes descobrem o bruxismo por dor ao acordar, estalos na mandíbula ou desgaste progressivo dos dentes observados na consulta.",
          "Nem todo apertamento gera dor intensa, por isso a avaliação preventiva é essencial.",
        ],
        bullets: [
          "Dor de cabeça frequente ao acordar",
          "Sensibilidade dental sem causa aparente",
          "Desgaste ou trincas em bordas dentais",
          "Tensão muscular em face e pescoço",
          "Estalos ou limitação de abertura bucal",
        ],
      },
      {
        title: "Como é feito o diagnóstico",
        paragraphs: [
          "O diagnóstico considera exame clínico, padrão de desgaste, histórico de sintomas e fatores de risco como estresse, ansiedade e alterações de sono.",
          "Em casos selecionados, exames complementares ajudam a descartar outras causas de dor orofacial.",
        ],
      },
      {
        title: "Opções de tratamento",
        paragraphs: [
          "ão existe solução única para todos os casos. O plano combina proteção mecânica, ajuste oclusal quando necessário e manejo de fatores comportamentais.",
          "O objetivo é reduzir sobrecarga, preservar estrutura dental e melhorar qualidade de vida.",
        ],
        bullets: [
          "Placa oclusal personalizada para uso noturno",
          "Ajustes oclusais indicados pelo dentista",
          "Fisioterapia e exercícios para musculatura mastigatória",
          "Abordagem multiprofissional para controle de estresse",
        ],
      },
      {
        title: "Cuidados do dia a dia",
        paragraphs: [
          "Pequenas mudanças de rotina ajudam a controlar crises, especialmente em fases de maior tensão emocional.",
          "Revisões periódicas permitem ajustar conduta e proteger dentes a longo prazo.",
        ],
        bullets: [
          "Evitar mascar objetos e roer unhas",
          "Reduzir cafeína no período noturno",
          "Praticar técnicas de relaxamento",
          "Manter acompanhamento odontológico regular",
        ],
      },
    ],
  },
];

export function findBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}
