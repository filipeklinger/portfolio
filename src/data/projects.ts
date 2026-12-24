import {
  ChartLine,
  Cloud,
  GraduationCap,
  Landmark,
  Palette,
  ShoppingCart,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type Accent = 'blue' | 'orange' | 'purple' | 'green' | 'pink' | 'teal' | 'indigo';

export interface Project {
  id: string;
  /** Trecho final da URL do projeto. */
  slug: string;
  title: string;
  /** Texto curto exibido no card da seção Projetos. */
  summary: string;
  icon: LucideIcon;
  accent: Accent;
  technologies: string[];
  /** Capa do estudo de caso. Sem imagem, o modal usa um gradiente com o ícone. */
  image?: string;

  // Estudo de caso. Campos ausentes não geram seção no modal.
  subtitle?: string;
  role?: string;
  type?: string;
  status?: string;
  overview: string;
  context?: string;
  challenge?: string;
  myRole?: string[];
  solution?: string;
  results?: string;
  features: string[];
  techCategories?: {
    backend?: string[];
    frontend?: string[];
    database?: string[];
    cloud?: string[];
    infrastructure?: string[];
  };
  gallery?: { image: string; caption: string }[];
}

/** Projetos em português. Os textos em inglês ficam em projects.en.ts. */
export const projectsPt: Project[] = [
  {
    id: 'plataforma-cursos',
    slug: 'plataforma-cursos',
    title: 'Plataforma Corporativa de Cursos',
    summary:
      'Plataforma corporativa de educação para treinamentos internos. Evolução da arquitetura responsável pelo cálculo de progresso dos alunos, utilizando processamento incremental baseado em DAG, persistência otimizada em MongoDB e cache em memória para melhoria de performance e escalabilidade.',
    icon: GraduationCap,
    accent: 'green',
    technologies: ['.NET C#', 'Angular', 'MongoDB'],
    role: 'Desenvolvedor Full Stack',
    type: 'TG4',
    overview:
      'Plataforma de cursos internos desenvolvida para uma instituição financeira, com o objetivo de oferecer treinamentos e capacitações aos colaboradores. Permite a gestão completa de cursos, usuários e relatórios de desempenho.',
    context:
      'O progresso dos alunos era recalculado por inteiro, uma única vez por dia. O processo era lento, e o que o aluno fazia só aparecia no progresso depois do recálculo seguinte.',
    challenge:
      'Cada curso tem um número variável de módulos, e o professor ou gestor define pesos próprios para trabalhos, provas, consumo de conteúdo e progresso. O cálculo precisava respeitar as regras de cada curso sem reprocessar tudo a cada mudança.',
    myRole: [
      'Desenho da arquitetura do cálculo de progresso',
      'Modelagem do DAG',
      'Definição do fluxo de propagação de dados',
      'Implementação da solução',
    ],
    solution:
      'Antes de implementar, dediquei semanas a desenhar o grafo e todo o fluxo de propagação dos dados. Modelei o cálculo como um DAG (grafo acíclico dirigido) que espelha a hierarquia do curso: conteúdos e avaliações alimentam assuntos, que alimentam módulos, que alimentam a trilha. Cada nó calcula o próprio progresso e nota e propaga o resultado para o nível acima.\nAs regras de cálculo ficam isoladas do acesso a dados, o que permite testar cada nó separadamente. Um controle de concorrência por aluno protege a consistência, e os recálculos pesados, como os causados por mudanças na estrutura do curso, rodam em segundo plano.\nA persistência foi otimizada em MongoDB e combinada com cache em memória.',
    results:
      'O progresso deixou de depender de um recálculo diário completo: quando o aluno avança, só os pontos afetados são recalculados.',
    features: [
      'Gestão completa de cursos e módulos',
      'Sistema de usuários com diferentes perfis',
      'Acompanhamento de progresso dos colaboradores',
      'Relatórios detalhados de desempenho',
      'Interface responsiva e intuitiva',
    ],
    techCategories: {
      backend: ['.NET C#'],
      frontend: ['Angular'],
      database: ['MongoDB'],
    },
  },
  {
    id: 'performance-empresarial',
    slug: 'performance-empresarial',
    title: 'Sistema de Performance Empresarial',
    summary:
      'Produto da TG4, usado por vários clientes, para monitoramento de KPIs, metas e desempenho organizacional. Dashboard interativo com visualizações em tempo real, alertas automatizados e relatórios gerenciais personalizáveis.',
    icon: ChartLine,
    accent: 'teal',
    technologies: ['Angular', '.NET', 'SQS', 'Workers Assíncronos'],
    role: 'Desenvolvedor Full Stack',
    type: 'Produto da TG4',
    overview:
      'Produto da TG4 para monitoramento de KPIs, metas e desempenho organizacional, usado por vários clientes. Dashboard interativo com visualizações em tempo real, alertas automatizados e relatórios gerenciais personalizáveis.',
    myRole: ['Sustentação do produto', 'Implementação de funcionalidades pontuais'],
    features: [
      'Monitoramento de KPIs e metas em tempo real',
      'Dashboard interativo com visualizações dinâmicas',
      'Alertas automatizados por e-mail e notificações',
      'Relatórios gerenciais personalizáveis',
      'Exportação de dados para Excel e PDF',
    ],
    techCategories: {
      backend: ['.NET', 'Workers Assíncronos'],
      frontend: ['Angular'],
      cloud: ['AWS SQS'],
    },
  },
  {
    id: 'aparelhos-financiados',
    slug: 'aparelhos-financiados',
    title: 'Gestão de Aparelhos Financiados',
    summary:
      'Integração entre lojas e a API de um fabricante para gerenciar aparelhos usados como garantia de financiamento. Estabilização e evolução de um fluxo serverless em Node.js e TypeScript na AWS, com Lambdas encadeadas por SQS e recuperação de falhas.',
    icon: Cloud,
    accent: 'pink',
    technologies: ['Node.js', 'TypeScript', 'AWS Lambda', 'SQS'],
    overview:
      'Serviço que integra lojas à API de um fabricante para gerenciar aparelhos financiados. O próprio aparelho é a garantia do financiamento, como acontece com um carro: ele é ativado na plataforma de gestão de dispositivos a partir da nota de venda, bloqueado se faltar pagamento e desbloqueado quando o pagamento é feito, até a quitação da dívida.',
    context:
      'O serviço já existia, mas falhava e entregava o processamento de forma parcial. O trabalho começou por colocar a casa em ordem e seguiu com a evolução do fluxo e novos serviços pedidos pelo cliente.',
    challenge:
      'Os aparelhos precisavam ser ativados pouco tempo depois da venda: passado o prazo, a API do fabricante não aceitava mais a ativação. Cada nota perdida significava um aparelho a menos no portfólio do cliente, ou seja, um financiamento sem garantia. Era preciso processar rápido um grande volume de notas, sem perder nenhuma quando uma etapa falhasse.',
    myRole: [
      'Correção das falhas e entregas parciais',
      'Evolução do fluxo para reduzir o tempo de processamento',
      'Implementação, em equipe, de novos serviços a pedido do cliente',
    ],
    solution:
      'A evolução foi feita sobre a arquitetura que já existia: o processamento é dividido em etapas, cada uma em uma AWS Lambda própria, que recebe por SQS as mensagens da etapa anterior.\nA recuperação de falhas usa dead-letter queues e filas de reprocessamento: o que falha é isolado e tentado de novo, sem interromper o restante do fluxo.',
    results:
      'O serviço foi estabilizado e o fluxo ficou mais rápido, para que os aparelhos sejam ativados dentro do prazo aceito pela API.',
    features: [
      'Integração das lojas com a API do fabricante',
      'Ativação de aparelhos a partir das notas de venda',
      'Bloqueio por falta de pagamento e desbloqueio após o pagamento',
      'Gestão do aparelho até a quitação da dívida',
      'Processamento assíncrono em etapas independentes',
      'Dead-letter queues e filas de reprocessamento',
      'Escalabilidade automática com arquitetura serverless',
    ],
    techCategories: { backend: ['Node.js', 'TypeScript', 'APIs REST'], cloud: ['AWS Lambda', 'AWS SQS'] },
  },
  {
    id: 'tim-live',
    slug: 'tim-live',
    title: 'Tim Live - Carrinho de Compras',
    summary:
      'Backend do carrinho de compras da plataforma Tim Live, permitindo seleção e aquisição de serviços de internet. Desenvolvido na TG4.',
    icon: ShoppingCart,
    accent: 'purple',
    technologies: ['.NET C#', 'MySQL'],
    image: '/img/timlive.webp',
    role: 'Desenvolvedor Backend',
    type: 'TG4',
    overview:
      'Desenvolvimento do backend para o carrinho de compras da plataforma Tim Live. O sistema permite que os usuários selecionem e adquiram serviços de internet de forma eficiente e segura.',
    solution:
      'A solução foi projetada para lidar com alto volume de transações, garantindo performance e segurança nas operações de e-commerce. O sistema integra com diversos serviços da Tim para validação de produtos e processamento de pedidos.',
    features: [
      'Gerenciamento de carrinho de compras em tempo real',
      'Validação de produtos e disponibilidade',
      'Integração com sistemas de pagamento',
      'Controle de sessão e autenticação',
      'API REST para comunicação com frontend',
      'Logs detalhados para auditoria',
    ],
    techCategories: { backend: ['.NET C#', 'API REST'], database: ['MySQL'] },
  },
  {
    id: 'arbi',
    slug: 'arbi',
    title: 'Arbi - Landing Page',
    summary:
      'Landing page desenvolvida para o banco Arbi, com design responsivo e otimizado para apresentar serviços bancários. Projeto realizado na TG4.',
    icon: Landmark,
    accent: 'blue',
    technologies: ['React'],
    image: '/img/arbi.webp',
    role: 'Desenvolvedor',
    type: 'TG4',
    overview:
      'Landing page desenvolvida para o banco Arbi, com foco em apresentar os serviços e soluções da instituição financeira, seguindo as diretrizes de marca e identidade visual do cliente.',
    solution:
      'O design é completamente responsivo e otimizado para navegação em dispositivos móveis e desktops, garantindo uma experiência consistente em todas as plataformas. A página foi construída com foco em performance e conversão.',
    features: [
      'Design responsivo para todos os dispositivos',
      'Otimização para SEO e performance',
      'Integração com formulários de contato',
      'Animações suaves e interativas',
      'Compatibilidade cross-browser',
    ],
    techCategories: { frontend: ['React', 'CSS3'] },
  },
  {
    id: 'cac',
    slug: 'cac',
    title: 'Centro de Arte e Cultura - UFRRJ',
    summary:
      'Sistema que informatizou a gestão do Centro de Arte e Cultura da UFRRJ: professores, alunos, oficinas e alocação de salas. Em uso até hoje, com cerca de 20 oficinas e 100 alunos.',
    icon: Palette,
    accent: 'indigo',
    technologies: ['PHP', 'MySQL', 'Bootstrap'],
    image: '/img/cac.webp',
    role: 'Desenvolvedor Full Stack',
    type: 'Projeto em equipe',
    status: 'Em uso',
    overview:
      'Sistema de gestão do Centro de Arte e Cultura (CAC) da Universidade Federal Rural do Rio de Janeiro. Centraliza o cadastro de professores e alunos, a organização das oficinas e a alocação de salas.',
    context:
      'O controle dos alunos e das oficinas era feito de forma manual. Com o aumento das atividades ofertadas, o CAC precisava de um sistema que desse mais controle sobre oficinas, alunos e professores e apoiasse os gestores na tomada de decisão.',
    challenge:
      'Várias oficinas dividem os mesmos prédios e salas, cada uma com seus dias e horários, e as vagas são limitadas. O sistema precisava evitar conflitos de horário e organizar a fila de quem aguardava uma vaga.',
    solution:
      'Aplicação em PHP no padrão MVC, com MySQL e comunicação em JSON com o front-end em Bootstrap.\nAo cadastrar uma turma, o sistema verifica se há conflito de horário na sala. Quando uma vaga é liberada, a lista de espera avança.',
    results:
      'O sistema continua em uso e atende hoje cerca de 20 oficinas e 100 alunos.',
    features: [
      'Cadastro de professores e alunos, com níveis de acesso',
      'Gestão de oficinas e turmas por período',
      'Alocação de salas com verificação de conflito de horário',
      'Matrícula com controle de vagas e lista de espera',
      'Grade de horários e lista de presença',
      'Relatórios e histórico de alunos',
    ],
    techCategories: {
      backend: ['PHP', 'MVC', 'TCPDF'],
      frontend: ['Bootstrap', 'JavaScript'],
      database: ['MySQL'],
    },
  },
  {
    id: 'anfope',
    slug: 'anfope',
    title: 'Anfope - Sistema de Gestão',
    summary:
      'Plataforma completa para gestão administrativa desenvolvida de ponta a ponta como freelancer. Contempla gestão de associados, anuidades, processos eleitorais, administração institucional e integração com provedores de pagamento.',
    icon: Users,
    accent: 'orange',
    technologies: ['HTML + JS', 'PHP', 'MariaDB'],
    image: '/img/anfope.webp',
    subtitle:
      'Plataforma completa para gestão administrativa desenvolvida de ponta a ponta como freelancer',
    role: 'Full Stack Developer (Freelancer)',
    type: 'Freelancer',
    status: 'Em uso',
    overview:
      'O sistema Anfope foi desenvolvido para facilitar a gestão de associados, professores, estudantes e demais participantes da organização. Seu principal objetivo é centralizar e automatizar processos administrativos, oferecendo uma solução completa para gerenciamento organizacional.',
    context:
      'A associação precisava de um sistema unificado para controlar todos os seus membros e processos internos. Antes do desenvolvimento do Anfope, a gestão era feita de forma manual ou com sistemas fragmentados, causando perda de tempo e erros nos processos administrativos. O projeto foi desenvolvido para substituir essa realidade por uma solução integrada e robusta.',
    challenge:
      'A principal dificuldade foi criar um sistema que fosse fácil de usar para usuários não técnicos, mas ao mesmo tempo oferecesse recursos avançados de gestão. Além disso, o sistema precisava lidar com processos eleitorais complexos e integração com sistemas de pagamento para anuidades.',
    myRole: [
      'Levantamento de requisitos',
      'Arquitetura do sistema',
      'Backend (PHP)',
      'Frontend (HTML + JS)',
      'Banco de Dados',
      'Integrações com provedores de pagamento',
    ],
    solution:
      'O sistema foi desenvolvido com arquitetura MVC, separando claramente a lógica de negócio da apresentação. O backend em PHP manipula todos os dados e regras de negócio, enquanto o frontend HTML + JavaScript cuida da interação com o usuário. Para as integrações bancárias, foi escolhida uma abordagem segura com redirecionamento para páginas de pagamento oficiais dos provedores.\nEm 2026, desenvolvi e publiquei o módulo de gestão de eventos, que cobre o ciclo completo: da divulgação e das inscrições à avaliação de trabalhos, aos certificados e à publicação dos anais. A versão foi validada com mais de 1.100 testes unitários e 250 testes de ponta a ponta.',
    features: [
      'Eventos: portal público, programação e inscrições com preço por perfil e lote',
      'Submissão e avaliação de trabalhos, sessões de apresentação e anais',
      'Certificados por participação, com validação pública',
      'Cadastro e gestão completa de associados',
      'Controle de acesso por perfis de usuário (admin, tesoureiro, coordenador)',
      'Emissão automática de certificados para eventos',
      'Gerenciamento de anuidades com alertas de vencimento',
      'Sistema eleitoral completo com candidaturas e votação',
      'Geração de relatórios administrativos em PDF',
    ],
    techCategories: {
      backend: ['PHP', 'MVC Architecture'],
      frontend: ['HTML5', 'JavaScript', 'CSS3'],
      database: ['MariaDB'],
    },
    gallery: [{ image: '/img/anfope.webp', caption: 'Tela inicial do sistema Anfope' }],
  },
];
