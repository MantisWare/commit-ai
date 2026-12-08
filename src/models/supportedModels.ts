/**
 * Hosted model ids CommitAI will send to each provider.
 * Checked against provider docs on 2026-12-08.
 * Keep docs/supported-models.md in step with this file.
 * `gpt-6.1` is not an id; the GPT-6.1 models are `gpt-6.1-terra` and `gpt-6.1-sol`.
 */

export interface SupportedModel {
  id: string;
  summary: string;
}

export const CATALOG_PROVIDERS = [
  'openai',
  'anthropic',
  'gemini',
  'groq',
  'mistral',
  'deepseek'
] as const;

export type CatalogProvider = typeof CATALOG_PROVIDERS[number];

export const MODEL_CATALOG_CHECKED = '2026-12-08';

export const SUPPORTED_MODELS: Record<CatalogProvider, SupportedModel[]> = {
  openai: [
    { id: 'gpt-6.1-terra', summary: 'fast default for commit messages' },
    { id: 'gpt-6.2-sol', summary: 'stronger everyday coding' },
    { id: 'gpt-6.2-astra', summary: 'most capable' },
    { id: 'gpt-6.1-sol', summary: 'GPT-6.1, nearer flagship quality' },
    { id: 'gpt-6-luna', summary: 'cheapest high-volume model' },
    { id: 'gpt-6-sol', summary: 'previous GPT-6 coding model' },
    { id: 'gpt-6-astra', summary: 'previous GPT-6 flagship' },
    { id: 'gpt-5.2', summary: 'previous flagship, still listed' },
    { id: 'gpt-4o-mini', summary: 'deprecated, shuts down 2027-01-14' },
    { id: 'gpt-4o', summary: 'deprecated, shuts down 2027-01-14' }
  ],
  anthropic: [
    { id: 'claude-sonnet-5-5', summary: 'balanced default' },
    { id: 'claude-haiku-5-5', summary: 'fastest, lowest cost' },
    { id: 'claude-opus-5-5', summary: 'long-running coding and knowledge work' },
    { id: 'claude-fable-5-2', summary: 'hardest reasoning' }
  ],
  gemini: [
    { id: 'gemini-4-hydrogen', summary: 'everyday default' },
    { id: 'gemini-4-neon', summary: 'faster frontier model' },
    { id: 'gemini-4-carbon', summary: 'strongest reasoning' },
    { id: 'gemini-3.8-flash', summary: 'previous-generation flash' },
    { id: 'gemini-3.5-flash-lite', summary: 'cheapest current flash-lite' }
  ],
  groq: [
    { id: 'openai/gpt-oss-20b', summary: 'fast default' },
    { id: 'openai/gpt-oss-120b', summary: 'larger open-weight model' },
    { id: 'llama-3.3-70b-versatile', summary: 'enterprise Llama 3.3 70B' },
    { id: 'llama-3.1-8b-instant', summary: 'enterprise Llama 3.1 8B' }
  ],
  mistral: [
    { id: 'mistral-small-2603', summary: 'efficient default (Small 4)' },
    { id: 'mistral-small-latest', summary: 'alias of Small 4' },
    { id: 'mistral-large-4-0', summary: 'most capable (Large 4)' },
    { id: 'mistral-large-4', summary: 'alias of Large 4' },
    { id: 'mistral-large-latest', summary: 'alias of Large 4' }
  ],
  deepseek: [
    { id: 'deepseek-flash', summary: 'default, DeepSeek-V4.1-Flash' },
    { id: 'deepseek-v4-pro', summary: 'larger pro model' },
    { id: 'deepseek-v4-flash', summary: 'legacy alias routed to Flash' }
  ]
};

export const MODEL_LIST: Record<CatalogProvider, string[]> = {
  openai: SUPPORTED_MODELS.openai.map((model) => model.id),
  anthropic: SUPPORTED_MODELS.anthropic.map((model) => model.id),
  gemini: SUPPORTED_MODELS.gemini.map((model) => model.id),
  groq: SUPPORTED_MODELS.groq.map((model) => model.id),
  mistral: SUPPORTED_MODELS.mistral.map((model) => model.id),
  deepseek: SUPPORTED_MODELS.deepseek.map((model) => model.id)
};

export const isCatalogProvider = (
  provider: string
): provider is CatalogProvider => {
  return (CATALOG_PROVIDERS as readonly string[]).includes(provider);
};

export const getDefaultModel = (provider: string | undefined): string => {
  if (provider !== undefined && isCatalogProvider(provider)) {
    return SUPPORTED_MODELS[provider][0].id;
  }

  return SUPPORTED_MODELS.openai[0].id;
};

export const assessConfiguredModel = (
  provider: string | undefined,
  model: string | undefined
): { status: 'pass' | 'warn'; details: string } => {
  const resolvedProvider = provider ?? 'openai';

  if (model === undefined || model === '') {
    return {
      status: 'warn',
      details: 'no model set — see the catalog below'
    };
  }

  if (!isCatalogProvider(resolvedProvider)) {
    return {
      status: 'pass',
      details: `${resolvedProvider} accepts the model id your server exposes`
    };
  }

  const known = SUPPORTED_MODELS[resolvedProvider].some(
    (entry) => entry.id === model
  );

  if (known) {
    return {
      status: 'pass',
      details: `${model} is in the ${resolvedProvider} catalog`
    };
  }

  return {
    status: 'warn',
    details: `${model} is not in the ${resolvedProvider} catalog — see the list below`
  };
};

export const supportedModelReportLines = (): string[] => {
  const lines: string[] = [`Catalog checked ${MODEL_CATALOG_CHECKED}`];

  for (const provider of CATALOG_PROVIDERS) {
    lines.push(provider);

    for (const model of SUPPORTED_MODELS[provider]) {
      const isDefault = model.id === SUPPORTED_MODELS[provider][0].id;
      const label = isDefault ? `${model.id} (default)` : model.id;
      lines.push(`  ${label} — ${model.summary}`);
    }
  }

  lines.push('ollama, mlx, azure, flowise, local');
  lines.push('  any model id exposed by that server');

  return lines;
};
