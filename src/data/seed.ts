import type {
  CareerMilestone,
  FacultyProject,
  MiniCodeSnippet,
  PortfolioItem,
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Guilherme das Neves Lima Pinto',
  nickname: 'Lai',
  handle: 'neveesgui',
  githubUrl: 'https://github.com/neveesgui',
  role: 'Desenvolvedor Mobile em formação · Sistemas para Internet & BCET',
  company: 'Zontek Solutions',
  status: 'Em evolução',
  location: 'Bahia, Brasil',
  bio: 'Construindo interfaces precisas, sistemas web resilientes e aplicações mobile. Este é meu arquivo vivo: repositórios reais, mini-códigos de estudo, projetos da UNIMAM/UFRB e marcos técnicos registrados no dia a dia.',
};

export const SEED_PROJECTS: PortfolioItem[] = [
  {
    id: 'curated-evoala',
    slug: 'evoala',
    title: 'Evoala',
    tagline: 'Plataforma digital focada em experiência fluida e arquitetura modular.',
    description:
      'Projeto desenvolvido com foco em organização de domínio, interface limpa e evolução contínua de produto. Estruturado para escalar componentes sem perder clareza de código.',
    status: 'Em andamento',
    category: 'Produto & Web',
    stack: ['TypeScript', 'React', 'Mobile-First', 'API REST'],
    repoUrl: 'https://github.com/neveesgui',
    githubRepoName: 'evoala',
    highlights: [
      'Arquitetura de componentes desacoplada e tipagem estrita',
      'Foco em performance de renderização e experiência responsiva',
      'Documentação viva de decisões técnicas e roadmap',
    ],
    learnings:
      'Modelar estados de interface com previsibilidade reduz drasticamente retrabalho quando o produto cresce.',
    featured: true,
    updatedAt: '2026-11-18',
    source: 'curated',
  },
  {
    id: 'curated-segunda-chamada',
    slug: 'plataforma-prova-segundaChamada',
    title: 'Plataforma Prova Segunda Chamada',
    tagline: 'Fluxo digital para solicitação, validação e acompanhamento de provas de segunda chamada.',
    description:
      'Sistema pensado para eliminar planilhas manuais e ruído de comunicação entre alunos, coordenação e secretaria acadêmica, trazendo rastreabilidade de prazos e deferimentos.',
    status: 'Concluído',
    category: 'Sistemas Acadêmicos',
    stack: ['TypeScript', 'React', 'SQL', 'Node.js'],
    repoUrl: 'https://github.com/neveesgui/plataforma-prova-segundaChamada',
    githubRepoName: 'plataforma-prova-segundaChamada',
    highlights: [
      'Fluxo claro de solicitação com anexos e justificativa',
      'Painel de acompanhamento de status por etapa',
      'Modelagem relacional orientada a integridade de prazos',
    ],
    learnings:
      'Mapear regras reais de secretaria acadêmica antes de codar evita edge cases críticos no fluxo de aprovação.',
    featured: true,
    updatedAt: '2026-10-04',
    source: 'curated',
  },
  {
    id: 'curated-proex-unimam',
    slug: 'proex-unimam-extensao',
    title: 'Iniciativa de Extensão PROEX — UNIMAM',
    tagline: 'Tecnologia aplicada à comunidade acadêmica e regional com foco em impacto prático.',
    description:
      'Projeto de extensão universitária desenvolvido na UNIMAM conectando fundamentos de Sistemas para Internet com necessidades reais de organização digital e acessibilidade.',
    status: 'Faculdade',
    category: 'Extensão Universitária',
    stack: ['Web', 'UX Editorial', 'Banco de Dados', 'Documentação'],
    repoUrl: 'https://github.com/neveesgui',
    highlights: [
      'Levantamento de requisitos direto com usuários finais',
      'Entrega iterativa com validação em ambiente real',
      'Ponte direta entre sala de aula e impacto comunitário',
    ],
    learnings:
      'Ouvir quem usa o sistema no dia a dia transforma requisitos vagos em fluxos simples e úteis.',
    featured: true,
    updatedAt: '2026-09-20',
    source: 'curated',
  },
];

export const SEED_SNIPPETS: MiniCodeSnippet[] = [
  {
    id: 'snippet-cpp20-ranges',
    title: 'Pipeline funcional com C++20 Ranges',
    language: 'cpp',
    languageLabel: 'C++20',
    filename: 'metrics_filter.cpp',
    category: 'Algoritmos & Performance',
    why: 'Filtrar e transformar séries numéricas sem alocar vetores intermediários, aproveitando avaliação lazy de std::views.',
    code: `#include <iostream>
#include <ranges>
#include <vector>

int main() {
    const std::vector<int> latencies_ms{18, 42, 120, 31, 95, 240, 27};

    auto slow_adjusted = latencies_ms
        | std::views::filter([](int ms) { return ms >= 40; })
        | std::views::transform([](int ms) { return ms * 1.05; });

    for (double value : slow_adjusted) {
        std::cout << value << " ms\\n";
    }
}`,
    tags: ['C++20', 'STL', 'Zero-Overhead'],
    repoUrl: 'https://github.com/neveesgui',
  },
  {
    id: 'snippet-python-retry',
    title: 'Retry com backoff exponencial em Python',
    language: 'python',
    languageLabel: 'Python',
    filename: 'http_retry.py',
    category: 'Automações & Scripts',
    why: 'Padronizar chamadas resilientes em scripts de automação e consumo de APIs com rate limit sem depender de bibliotecas externas.',
    code: `import time
from typing import Callable, TypeVar

T = TypeVar("T")

def with_backoff(fn: Callable[[], T], retries: int = 3, base_delay: float = 0.6) -> T:
    for attempt in range(retries):
        try:
            return fn()
        except Exception:
            if attempt == retries - 1:
                raise
            time.sleep(base_delay * (2 ** attempt))
    raise RuntimeError("Unreachable")`,
    tags: ['Python', 'Resiliência', 'Automação'],
    repoUrl: 'https://github.com/neveesgui',
  },
  {
    id: 'snippet-csharp-result',
    title: 'Result Pattern enxuto em C#',
    language: 'csharp',
    languageLabel: 'C#',
    filename: 'Result.cs',
    category: 'Arquitetura & Tipagem',
    why: 'Evitar exceções para controle de fluxo de domínio em regras de negócio, tornando falhas explícitas na assinatura do método.',
    code: `public readonly record struct Result<T>(T? Value, string? Error)
{
    public bool IsSuccess => Error is null;

    public static Result<T> Ok(T value) => new(value, null);
    public static Result<T> Fail(string error) => new(default, error);

    public TOut Match<TOut>(Func<T, TOut> onOk, Func<string, TOut> onFail) =>
        IsSuccess ? onOk(Value!) : onFail(Error!);
}`,
    tags: ['C#', 'Clean Code', 'Domain'],
    repoUrl: 'https://github.com/neveesgui',
  },
  {
    id: 'snippet-sql-window',
    title: 'Ranking de entregas por período com Window Functions',
    language: 'sql',
    languageLabel: 'SQL',
    filename: 'cohort_ranking.sql',
    category: 'Banco de Dados',
    why: 'Calcular evolução acumulada e posição por categoria diretamente no PostgreSQL sem pós-processamento pesado na aplicação.',
    code: `WITH monthly_commits AS (
  SELECT
    category,
    date_trunc('month', updated_at) AS month_ref,
    count(*) AS deliveries
  FROM portfolio_items
  GROUP BY 1, 2
)
SELECT
  category,
  month_ref,
  deliveries,
  sum(deliveries) OVER (PARTITION BY category ORDER BY month_ref) AS cumulative_total
FROM monthly_commits
ORDER BY month_ref DESC, deliveries DESC;`,
    tags: ['PostgreSQL', 'Window Functions', 'Analytics'],
    repoUrl: 'https://github.com/neveesgui',
  },
];

export const SEED_FACULTY: FacultyProject[] = [
  {
    id: 'faculty-proex',
    title: 'Programa de Extensão Universitária (PROEX)',
    institution: 'PROEX',
    course: 'Sistemas para Internet — UNIMAM',
    semester: '2025.2 – 2026.2',
    summary:
      'Atuação em projeto de extensão conectando desenvolvimento de software, organização de processos digitais e impacto direto na comunidade.',
    theoryLink: 'Engenharia de Requisitos, Arquitetura Web e Interação Humano-Computador.',
    practiceOutcome:
      'Entregas incrementais validadas com usuários reais, documentação técnica e melhoria de fluxo operacional.',
    stack: ['TypeScript', 'React', 'UX', 'Modelagem de Dados'],
    repoUrl: 'https://github.com/neveesgui',
    status: 'Em andamento',
  },
  {
    id: 'faculty-segunda-chamada',
    title: 'Sistema de Gestão de Provas de Segunda Chamada',
    institution: 'UNIMAM',
    course: 'Sistemas para Internet',
    semester: '2026.1',
    summary:
      'Modelagem completa e implementação de plataforma web para digitalizar solicitações acadêmicas com trilha de auditoria.',
    theoryLink: 'Banco de Dados Relacionais, Engenharia de Software e Desenvolvimento Web Full-Stack.',
    practiceOutcome:
      'Redução de etapas manuais, validação estruturada de prazos e interface acessível para alunos e coordenação.',
    stack: ['React', 'TypeScript', 'SQL', 'REST'],
    repoUrl: 'https://github.com/neveesgui/plataforma-prova-segundaChamada',
    status: 'Concluído',
  },
  {
    id: 'faculty-bcet-fundamentos',
    title: 'Laboratório de Algoritmos & Modelagem Matemática',
    institution: 'UFRB',
    course: 'BCET — Bacharelado em Ciências Exatas e Tecnológicas',
    semester: '2025.1 – Atual',
    summary:
      'Caderno técnico de implementações em C++20 e Python traduzindo conceitos de cálculo, álgebra linear e estruturas de dados em código verificável.',
    theoryLink: 'Cálculo, Álgebra Linear, Física Computacional e Estruturas de Dados.',
    practiceOutcome:
      'Base analítica sólida para resolver problemas de performance, simulação numérica e complexidade algorítmica.',
    stack: ['C++20', 'Python', 'Estruturas de Dados', 'Matemática'],
    repoUrl: 'https://github.com/neveesgui',
    status: 'Em andamento',
  },
];

export const SEED_MILESTONES: CareerMilestone[] = [
  {
    id: 'ms-zontek',
    dateLabel: '2026 · Atual',
    sortDate: '2026-10-01',
    title: 'Desenvolvedor Mobile em formação',
    organization: 'Zontek Solutions',
    kind: 'Carreira',
    summary:
      'Imersão prática em ciclo real de desenvolvimento mobile, boas práticas de arquitetura de interface, versionamento e entrega contínua em equipe.',
    tags: ['Mobile', 'UI Engineering', 'Git Flow'],
  },
  {
    id: 'ms-ufrb',
    dateLabel: '2025 – Atual',
    sortDate: '2025-08-01',
    title: 'Ingresso no BCET (Ciências Exatas e Tecnológicas)',
    organization: 'UFRB — Universidade Federal do Recôncavo da Bahia',
    kind: 'Acadêmico',
    summary:
      'Aprofundamento em fundamentos matemáticos, pensamento científico e computação aplicada em paralelo à graduação tecnológica.',
    tags: ['BCET', 'Exatas', 'Fundamentos'],
  },
  {
    id: 'ms-unimam',
    dateLabel: '2024 – Atual',
    sortDate: '2024-02-01',
    title: 'Graduação em Sistemas para Internet & Extensão PROEX',
    organization: 'UNIMAM',
    kind: 'Acadêmico',
    summary:
      'Construção de sistemas web completos, modelagem de bancos de dados e atuação ativa em projetos de extensão universitária.',
    tags: ['Sistemas para Internet', 'PROEX', 'Web'],
  },
  {
    id: 'ms-archive',
    dateLabel: '2026 · Marco',
    sortDate: '2026-12-01',
    title: 'Lançamento do Arquivo Técnico Vivo (neveesgui)',
    organization: 'Projeto Pessoal',
    kind: 'Projeto',
    summary:
      'Criação deste portfólio-diário com sincronização do GitHub, galeria de mini-códigos via Shiki e curadoria persistente em Supabase Free Tier.',
    tags: ['TypeScript', 'Vanilla Extract', 'Supabase'],
  },
];
