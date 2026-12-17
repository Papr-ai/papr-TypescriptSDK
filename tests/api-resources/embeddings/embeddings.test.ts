// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Papr from '@papr/memory';

const client = new Papr({
  xAPIKey: 'My X API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource embeddings', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.embeddings.create({
      input: ['def add(a, b): return a + b'],
      input_type: 'document',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.embeddings.create({
      input: ['def add(a, b): return a + b'],
      input_type: 'document',
      band_schema_id: 'band_schema_id',
      instruction: 'Given a code search query, retrieve relevant code snippets',
      model: 'papr-embed-code-1-4b',
      reasoning: { effort: 'low', tier: 'swift' },
      schema_id: 'schema_id',
      scoring: 'concat',
    });
  });
});
