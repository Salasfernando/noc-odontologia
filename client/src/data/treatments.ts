export interface TreatmentItem {
  name: string;
  slug: string;
  description: string;
  benefits: string[];
  howItWorks: string[];
  care: string[];
}

export interface TreatmentCategory {
  name: string;
  slug: string;
  description: string;
  items: TreatmentItem[];
}

export const treatmentCategories: TreatmentCategory[] = [
  {
    name: "Estética e Harmonização do Sorriso",
    slug: "estetica-harmonizacao-sorriso",
    description:
      "Categoria voltada para quem deseja melhorar aparência, proporção e harmonia do sorriso. A avaliação define quais ajustes estéticos trazem resultado natural sem perder funcionalidade.",
    items: [
      {
        name: "Odontologia Estética",
        slug: "odontologia-estetica",
        description:
          "Conjunto de procedimentos para corrigir forma, cor e detalhes do sorriso com foco em naturalidade. Ideal para quem busca um resultado elegante e alinhado ao próprio perfil facial.",
        benefits: [
          "Melhora harmonia e aparência geral do sorriso.",
          "Eleva autoestima e segurança ao falar e sorrir.",
          "Resultados personalizados para o seu perfil facial.",
        ],
        howItWorks: [
          "Avaliação estética e funcional com fotos e planejamento clínico.",
          "Definição dos procedimentos indicados para seu objetivo.",
          "Execução em etapas, com ajustes para resultado natural.",
        ],
        care: [
          "Manter higiene bucal rigorosa e acompanhamento periódico.",
          "Evitar hábitos que desgastam dentes, como roer unhas.",
          "Seguir orientações de manutenção para preservar o resultado.",
        ],
      },
      {
        name: "Lentes de Contato Dental",
        slug: "lentes-de-contato-dental",
        description:
          "Lâminas ultrafinas em porcelana que corrigem formato, pequenas assimetrias e tonalidade dos dentes. O planejamento digital aumenta previsibilidade estética antes do procedimento.",
        benefits: [
          "Corrige formato e proporção dos dentes com naturalidade.",
          "Proporciona resultado estético rápido e previsível.",
          "Melhora cor e uniformidade do sorriso.",
        ],
        howItWorks: [
          "Planejamento digital do sorriso e prova estética prévia.",
          "Preparo mínimo dos dentes quando necessário.",
          "Confecção e cimentação precisa das lentes em porcelana.",
        ],
        care: [
          "Evitar morder objetos duros para não fraturar as lentes.",
          "Usar placa noturna quando houver bruxismo.",
          "Manter revisão periódica para controle de adaptação.",
        ],
      },
      {
        name: "Clareamento Dental",
        slug: "clareamento-dental",
        description:
          "Tratamento para remover pigmentações e recuperar brilho do sorriso com segurança clínica. Pode ser feito em consultório, em casa com supervisão ou em protocolo combinado.",
        benefits: [
          "Dentes mais claros e aparência rejuvenescida.",
          "Melhora estética com procedimento conservador.",
          "Pode ser personalizado para sensibilidade e rotina.",
        ],
        howItWorks: [
          "Avaliação da cor inicial e indicação do protocolo ideal.",
          "Aplicação de agentes clareadores em consultório ou moldeiras.",
          "Monitoramento clínico para segurança e estabilidade de cor.",
        ],
        care: [
          "Evitar alimentos com corantes nas primeiras 48 horas.",
          "Usar dessensibilizantes quando indicados.",
          "Manter higiene e retornos para retoques quando necessário.",
        ],
      },
      {
        name: "Alinhadores Invisíveis",
        slug: "alinhadores-invisiveis",
        description:
          "Opção ortodôntica estética para alinhar dentes sem o visual do aparelho tradicional. O fluxo digital permite acompanhar etapas e estimar evolução com mais clareza.",
        benefits: [
          "Alinhamento dentário discreto e confortável.",
          "Facilita higiene por serem removíveis.",
          "Planejamento digital com previsibilidade de etapas.",
        ],
        howItWorks: [
          "Escaneamento intraoral e simulação digital do tratamento.",
          "Uso sequencial de alinhadores com trocas programadas.",
          "Consultas de acompanhamento para controle da movimentação.",
        ],
        care: [
          "Usar os alinhadores pelo tempo recomendado diariamente.",
          "Retirar apenas para alimentação e higiene.",
          "Higienizar os alinhadores para evitar odor e manchas.",
        ],
      },
      {
        name: "Gengivoplastia",
        slug: "gengivoplastia",
        description:
          "Procedimento para ajustar o contorno gengival e equilibrar a exposição dentária no sorriso. Indicado quando há excesso de gengiva ou assimetria estética na moldura dos dentes.",
        benefits: [
          "Melhora o contorno gengival e a simetria do sorriso.",
          "Destaca melhor a anatomia natural dos dentes.",
          "Contribui para estética mais harmônica do rosto.",
        ],
        howItWorks: [
          "Avaliação do nível gengival e proporção dentária.",
          "Remodelação cuidadosa do tecido gengival.",
          "Controle pós-operatório para cicatrização adequada.",
        ],
        care: [
          "Seguir dieta de consistência leve nos primeiros dias.",
          "Evitar escovação traumática na área operada.",
          "Cumprir retorno para acompanhamento da cicatrização.",
        ],
      },
      {
        name: "Harmonização Facial",
        slug: "harmonizacao-facial",
        description:
          "Abordagens estéticas complementares para equilibrar pontos faciais e valorizar o sorriso no conjunto do rosto. Sempre com foco em resultado natural, segurança e indicação individual.",
        benefits: [
          "Melhora equilíbrio entre sorriso e traços faciais.",
          "Realça contornos com aspecto natural.",
          "Aumenta autoestima com planejamento individualizado.",
        ],
        howItWorks: [
          "Análise facial completa e definição de objetivos realistas.",
          "Seleção de técnicas e produtos de acordo com o caso.",
          "Aplicações em etapas para controle fino de resultado.",
        ],
        care: [
          "Respeitar orientações de repouso e compressas quando indicado.",
          "Evitar manipular áreas tratadas nas primeiras horas.",
          "Retornar para revisão e manutenção periódica.",
        ],
      },
    ],
  },
  {
    name: "Saúde Bucal e Tratamentos Clínicos",
    slug: "saude-bucal-tratamentos-clinicos",
    description:
      "Área dedicada à manutenção da saúde bucal, prevenção de problemas e tratamento de quadros clínicos comuns. O objetivo é controlar dor, preservar dentes e evitar complicações futuras.",
    items: [
      {
        name: "Prevenção Odontológica",
        slug: "prevencao-odontologica",
        description:
          "Rotina de consultas, limpeza e orientação personalizada para reduzir risco de cárie e doença gengival. A prevenção diminui urgências e ajuda a manter tratamentos por mais tempo.",
        benefits: [
          "Reduz risco de cáries e doenças gengivais.",
          "Evita tratamentos mais complexos no futuro.",
          "Mantém saúde bucal e estética por mais tempo.",
        ],
        howItWorks: [
          "Consultas periódicas com avaliação clínica completa.",
          "Profilaxia e remoção de placa e tártaro.",
          "Orientações personalizadas de higiene e hábitos.",
        ],
        care: [
          "Escovar dentes e usar fio dental diariamente.",
          "Reduzir consumo frequente de açúcar.",
          "Manter periodicidade das revisões recomendadas.",
        ],
      },
      {
        name: "Tratamento de Canal (Endodontia)",
        slug: "tratamento-de-canal-endodontia",
        description:
          "Procedimento indicado quando há inflamação ou infecção interna do dente, geralmente com dor intensa. Permite preservar a estrutura dentária e controlar o foco infeccioso com segurança.",
        benefits: [
          "Alivia dor e elimina infecção interna do dente.",
          "Preserva o dente natural quando possível.",
          "Evita extração e complicações infecciosas.",
        ],
        howItWorks: [
          "Diagnóstico com exame clínico e radiográfico.",
          "Remoção do tecido comprometido e desinfecção interna.",
          "Selamento do canal e restauração da estrutura dentária.",
        ],
        care: [
          "Evitar mastigar no lado tratado até liberação.",
          "Tomar medicação prescrita corretamente.",
          "Realizar restauração definitiva para proteger o dente.",
        ],
      },
      {
        name: "Tratamento de Gengiva (Periodontia)",
        slug: "tratamento-de-gengiva-periodontia",
        description:
          "Tratamento para gengivite e periodontite, reduzindo inflamação, sangramento e perda de suporte ósseo. Fundamental para manter dentes naturais e aumentar sucesso de implantes e próteses.",
        benefits: [
          "Controla sangramento, inflamação e mau hálito.",
          "Reduz progressão de perda óssea ao redor dos dentes.",
          "Contribui para estabilidade de dentes e implantes.",
        ],
        howItWorks: [
          "Avaliação periodontal com sondagem gengival.",
          "Raspagem e descontaminação das superfícies radiculares.",
          "Acompanhamento periódico para manutenção do controle.",
        ],
        care: [
          "Manter técnica correta de escovação e fio dental.",
          "Evitar tabagismo, que piora resposta periodontal.",
          "Comparecer às manutenções no intervalo indicado.",
        ],
      },
      {
        name: "Ortodontia",
        slug: "ortodontia",
        description:
          "Correção de alinhamento dentário e mordida para melhorar mastigação, higiene e estética. O plano considera idade, objetivo estético e complexidade funcional de cada caso.",
        benefits: [
          "Melhora alinhamento dentário e função mastigatória.",
          "Facilita higiene e reduz risco de cárie por apinhamento.",
          "Valoriza estética do sorriso e equilíbrio facial.",
        ],
        howItWorks: [
          "Diagnóstico ortodôntico com exames e planejamento.",
          "Instalação do aparelho ou alinhadores conforme indicação.",
          "Ajustes periódicos para progressão controlada.",
        ],
        care: [
          "Manter higiene rigorosa em dentes e aparelho.",
          "Evitar alimentos muito duros ou pegajosos.",
          "Usar contenção após tratamento conforme orientação.",
        ],
      },
      {
        name: "Odontopediatria",
        slug: "odontopediatria",
        description:
          "Atendimento infantil com abordagem acolhedora para criar vínculo positivo com o consultório. Foco em prevenção, desenvolvimento saudável e orientação para pais e responsáveis.",
        benefits: [
          "Promove desenvolvimento bucal saudável desde cedo.",
          "Previne cáries e hábitos prejudiciais na infância.",
          "Cria experiência positiva da criança com o dentista.",
        ],
        howItWorks: [
          "Avaliação lúdica e adaptada à idade da criança.",
          "Ações preventivas como limpeza, flúor e selantes.",
          "Orientação contínua para pais e responsáveis.",
        ],
        care: [
          "Acompanhar escovação e uso correto do creme dental.",
          "Controlar consumo de açúcar ao longo do dia.",
          "Manter rotina de revisões infantis periódicas.",
        ],
      },
    ],
  },
  {
    name: "Reabilitação Oral",
    slug: "reabilitacao-oral",
    description:
      "Categoria para reconstruir o sorriso quando há perda dentária, desgaste ou comprometimento funcional. Une planejamento estético e funcional para devolver conforto na mastigação e autoconfiança.",
    items: [
      {
        name: "Implantes Dentários",
        slug: "implantes-dentarios",
        description:
          "Solução fixa para substituir dentes perdidos com estabilidade e alto desempenho mastigatório. O planejamento avalia osso, gengiva e necessidades estéticas antes da instalação.",
        benefits: [
          "Recupera função mastigatória com estabilidade.",
          "Melhora estética e segurança ao sorrir.",
          "Ajuda a preservar estrutura óssea da região.",
        ],
        howItWorks: [
          "Avaliação clínica e por imagem para planejamento.",
          "Instalação do implante e fase de osseointegração.",
          "Confecção da prótese final após integração.",
        ],
        care: [
          "Manter higiene rigorosa da área implantada.",
          "Evitar esforços mastigatórios precoces.",
          "Realizar manutenção periódica para longevidade.",
        ],
      },
      {
        name: "Prótese Dentária",
        slug: "protese-dentaria",
        description:
          "Recurso para repor dentes e recuperar função com adaptação individual ao seu caso. Pode envolver próteses fixas, removíveis ou sobre implantes, conforme indicação clínica.",
        benefits: [
          "Restabelece mastigação e apoio labial.",
          "Melhora fala e aparência do sorriso.",
          "Pode ser adaptada ao perfil funcional do paciente.",
        ],
        howItWorks: [
          "Planejamento do tipo de prótese ideal para o caso.",
          "Moldagens/escaneamentos e provas de adaptação.",
          "Entrega final com ajustes funcionais e estéticos.",
        ],
        care: [
          "Higienizar diariamente conforme o tipo de prótese.",
          "Retirar próteses removíveis no período recomendado.",
          "Fazer ajustes periódicos para conforto e estabilidade.",
        ],
      },
      {
        name: "Restaurações Dentárias",
        slug: "restauracoes-dentarias",
        description:
          "Reconstrução de dentes fraturados ou com cárie para restaurar forma, resistência e estética. Materiais modernos permitem resultado natural e durável quando bem planejado.",
        benefits: [
          "Recupera função e resistência do dente.",
          "Devolve estética com cor próxima ao natural.",
          "Interrompe progressão de cárie e desgaste.",
        ],
        howItWorks: [
          "Remoção da área comprometida e preparo do dente.",
          "Aplicação do material restaurador por camadas.",
          "Acabamento e ajuste de mordida para conforto.",
        ],
        care: [
          "Evitar hábitos parafuncionais, como apertamento.",
          "Manter higiene adequada para prevenir infiltrações.",
          "Realizar revisões para controle de integridade.",
        ],
      },
    ],
  },
  {
    name: "Urgência e Cirurgias",
    slug: "urgencia-cirurgias",
    description:
      "Frente de atendimento para dor aguda, infecções e procedimentos cirúrgicos odontológicos. A condução clínica prioriza segurança, controle de sintomas e recuperação adequada.",
    items: [
      {
        name: "Emergência Odontológica",
        slug: "emergencia-odontologica",
        description:
          "Atendimento imediato para dor intensa, trauma, inchaço ou quebra dentária inesperada. O foco inicial é aliviar sintomas e estabilizar o quadro com orientação rápida.",
        benefits: [
          "Alívio rápido da dor e desconforto agudo.",
          "Reduz risco de agravamento da condição.",
          "Direciona tratamento definitivo com agilidade.",
        ],
        howItWorks: [
          "Triagem e avaliação clínica da urgência.",
          "Intervenção inicial para estabilização do quadro.",
          "Definição de plano complementar para continuidade.",
        ],
        care: [
          "Seguir rigorosamente orientações e medicações.",
          "Evitar automedicação sem indicação profissional.",
          "Retornar para conclusão do tratamento.",
        ],
      },
      {
        name: "Extração de Siso",
        slug: "extracao-de-siso",
        description:
          "Remoção de terceiros molares quando há dor, inflamação, falta de espaço ou risco ortodôntico. Inclui avaliação por imagem e acompanhamento do pós-operatório para recuperação segura.",
        benefits: [
          "Resolve dor recorrente e inflamações locais.",
          "Previne impactos em dentes vizinhos.",
          "Evita complicações futuras de posição e higiene.",
        ],
        howItWorks: [
          "Avaliação radiográfica e planejamento cirúrgico.",
          "Remoção do siso com técnica adequada ao caso.",
          "Acompanhamento pós-operatório para controle de cicatrização.",
        ],
        care: [
          "Repousar e usar compressa fria nas primeiras horas.",
          "Evitar alimentos quentes e esforço físico inicial.",
          "Seguir higiene e medicação conforme prescrição.",
        ],
      },
      {
        name: "Cirurgias Orais",
        slug: "cirurgias-orais",
        description:
          "Procedimentos cirúrgicos para resolver alterações funcionais, infecciosas ou estruturais da cavidade oral. A indicação é individual e baseada em diagnóstico clínico completo.",
        benefits: [
          "Resolve alterações que não melhoram com terapia conservadora.",
          "Melhora função, conforto e prognóstico bucal.",
          "Permite correções estruturais com planejamento seguro.",
        ],
        howItWorks: [
          "Diagnóstico clínico e por imagem da indicação cirúrgica.",
          "Realização do procedimento com técnica específica.",
          "Acompanhamento pós-operatório e reavaliação da evolução.",
        ],
        care: [
          "Respeitar orientações de repouso e alimentação.",
          "Evitar tabagismo e álcool durante recuperação.",
          "Retornar nas datas de revisão e remoção de pontos.",
        ],
      },
      {
        name: "Frenectomia",
        slug: "frenectomia",
        description:
          "Correção de freios labiais ou linguais que limitam fala, amamentação, higiene ou movimentação. Procedimento rápido com objetivo funcional e conforto no dia a dia.",
        benefits: [
          "Melhora mobilidade de língua ou lábio.",
          "Pode favorecer fala, amamentação e higiene.",
          "Procedimento rápido com recuperação geralmente tranquila.",
        ],
        howItWorks: [
          "Avaliação funcional para confirmar indicação.",
          "Liberação cirúrgica do freio alterado.",
          "Acompanhamento de cicatrização e função.",
        ],
        care: [
          "Seguir orientações de higiene da área operada.",
          "Realizar exercícios funcionais quando indicados.",
          "Manter retorno para avaliação de resultado.",
        ],
      },
      {
        name: "Bichectomia",
        slug: "bichectomia",
        description:
          "Procedimento para redução de volume em região de bochechas quando há indicação estética adequada. Exige avaliação criteriosa para manter harmonia e naturalidade facial.",
        benefits: [
          "Refina contorno facial em casos selecionados.",
          "Pode melhorar definição de terço médio da face.",
          "Resultado progressivo com planejamento individual.",
        ],
        howItWorks: [
          "Avaliação anatômica e estética para indicação segura.",
          "Remoção parcial da bola de Bichat por via interna.",
          "Monitoramento da evolução até estabilização do contorno.",
        ],
        care: [
          "Seguir dieta macia e fria no início do pós-operatório.",
          "Evitar atividades intensas nos primeiros dias.",
          "Cumprir medicação e retornos de controle.",
        ],
      },
      {
        name: "Enxertos Ósseos",
        slug: "enxertos-osseos",
        description:
          "Técnica de reconstrução óssea para recuperar volume e viabilizar implantes ou reabilitações complexas. Essencial em casos com perda óssea para aumentar previsibilidade de tratamento.",
        benefits: [
          "Recupera volume ósseo em áreas com perda.",
          "Viabiliza implantes e reabilitações mais previsíveis.",
          "Melhora suporte para função e estética futura.",
        ],
        howItWorks: [
          "Avaliação por imagem para mensurar defeito ósseo.",
          "Aplicação do biomaterial/enxerto na área indicada.",
          "Período de cicatrização para integração do enxerto.",
        ],
        care: [
          "Evitar trauma local e esforço físico inicial.",
          "Usar medicações e antissépticos conforme prescrição.",
          "Manter revisões para acompanhar formação óssea.",
        ],
      },
    ],
  },
];

export function findCategoryBySlug(slug: string) {
  return treatmentCategories.find((category) => category.slug === slug);
}

export function findItemBySlug(slug: string) {
  for (const category of treatmentCategories) {
    const item = category.items.find((current) => current.slug === slug);
    if (item) {
      return { item, category };
    }
  }

  return null;
}
