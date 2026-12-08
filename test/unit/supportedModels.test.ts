import {
  assessConfiguredModel,
  getDefaultModel,
  MODEL_LIST,
  supportedModelReportLines
} from '../../src/models/supportedModels';

describe('supported model catalog', () => {
  it('uses gpt-6.1-terra as the OpenAI default', () => {
    expect(getDefaultModel('openai')).toBe('gpt-6.1-terra');
    expect(getDefaultModel(undefined)).toBe('gpt-6.1-terra');
    expect(MODEL_LIST.openai[0]).toBe('gpt-6.1-terra');
  });

  it('does not treat gpt-6.1 as a model id', () => {
    expect(MODEL_LIST.openai).not.toContain('gpt-6.1');
    expect(assessConfiguredModel('openai', 'gpt-6.1').status).toBe('warn');
  });

  it('accepts a catalog id and leaves server-defined providers alone', () => {
    expect(assessConfiguredModel('openai', 'gpt-6.1-terra')).toEqual({
      status: 'pass',
      details: 'gpt-6.1-terra is in the openai catalog'
    });
    expect(assessConfiguredModel('local', 'qwen-0.5b').status).toBe('pass');
    expect(assessConfiguredModel('openai', '').status).toBe('warn');
  });

  it('prints every hosted provider in the check report', () => {
    const lines = supportedModelReportLines();

    expect(lines[0]).toContain('2026-12-08');
    expect(lines).toContain('openai');
    expect(lines).toContain('  gpt-6.1-terra (default) — fast default for commit messages');
    expect(lines).toContain('anthropic');
    expect(lines).toContain('gemini');
    expect(lines).toContain('groq');
    expect(lines).toContain('mistral');
    expect(lines).toContain('deepseek');
    expect(lines.join('\n')).not.toMatch(/gpt-6\.1(?!-)/);
  });
});
