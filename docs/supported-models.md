# Supported models

`cmt check` prints this catalog and warns when `CMT_MODEL` is not in it for the active hosted provider. The printed list is generated from `src/models/supportedModels.ts`. This page matches that file as of **2026-12-08**.

`gpt-6.1` is not an OpenAI model id. The GPT-6.1 models are `gpt-6.1-terra` and `gpt-6.1-sol`.

Ollama, MLX, Azure, Flowise, and the built-in local runtime accept whatever model id that server exposes. They are not in the table below.

The first id in each group is the default CommitAI uses when that provider is selected and `CMT_MODEL` is unset.

## OpenAI

| Model id | Role |
| --- | --- |
| `gpt-6.1-terra` | Fast default for commit messages. Chat Completions. |
| `gpt-6.2-sol` | Stronger everyday coding. Chat Completions. |
| `gpt-6.2-astra` | Most capable. |
| `gpt-6.1-sol` | GPT-6.1, nearer flagship quality. |
| `gpt-6-luna` | Cheapest high-volume model. |
| `gpt-6-sol` | Previous GPT-6 coding model. |
| `gpt-6-astra` | Previous GPT-6 flagship. |
| `gpt-5.2` | Previous flagship, still listed. |
| `gpt-4o-mini` | Deprecated. Shuts down 2027-01-14. |
| `gpt-4o` | Deprecated. Shuts down 2027-01-14. |

Set it with:

```sh
cmt config set CMT_AI_PROVIDER=openai CMT_MODEL=gpt-6.1-terra
```

## Anthropic

| Model id | Role |
| --- | --- |
| `claude-sonnet-5-5` | Balanced default. |
| `claude-haiku-5-5` | Fastest, lowest cost. |
| `claude-opus-5-5` | Long-running coding and knowledge work. |
| `claude-fable-5-2` | Hardest reasoning. |

## Gemini

| Model id | Role |
| --- | --- |
| `gemini-4-hydrogen` | Everyday default. |
| `gemini-4-neon` | Faster frontier model. |
| `gemini-4-carbon` | Strongest reasoning. |
| `gemini-3.8-flash` | Previous-generation flash. |
| `gemini-3.5-flash-lite` | Cheapest current flash-lite. |

`gemini-4-argon` is deprecated and routes to `gemini-4-carbon` from 2026-12-15. It is not in the catalog.

## Groq

| Model id | Role |
| --- | --- |
| `openai/gpt-oss-20b` | Fast default. |
| `openai/gpt-oss-120b` | Larger open-weight model. |
| `llama-3.3-70b-versatile` | Enterprise Llama 3.3 70B. |
| `llama-3.1-8b-instant` | Enterprise Llama 3.1 8B. |

## Mistral

| Model id | Role |
| --- | --- |
| `mistral-small-2603` | Efficient default (Small 4). |
| `mistral-small-latest` | Alias of Small 4. |
| `mistral-large-4-0` | Most capable (Large 4). |
| `mistral-large-4` | Alias of Large 4. |
| `mistral-large-latest` | Alias of Large 4. |

## DeepSeek

| Model id | Role |
| --- | --- |
| `deepseek-flash` | Default. DeepSeek-V4.1-Flash. |
| `deepseek-v4-pro` | Larger pro model. |
| `deepseek-v4-flash` | Legacy alias. Requests are served by Flash. |

Base URL: `https://api.deepseek.com`

## Sources

Checked 2026-12-08:

- https://developers.openai.com/api/docs/models/all
- https://developers.openai.com/api/docs/deprecations
- https://developers.openai.com/api/docs/models/gpt-6.1-terra
- https://developers.openai.com/api/docs/models/gpt-6.2-sol
- https://docs.anthropic.com/en/docs/about-claude/models
- https://ai.google.dev/gemini-api/docs/models
- https://console.groq.com/docs/models
- https://docs.mistral.ai/inference/model-selection
- https://api-docs.deepseek.com/quick_start/pricing
