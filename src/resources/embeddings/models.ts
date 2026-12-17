// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Models extends APIResource {
  /**
   * Models you can pass to POST /v1/embeddings, with their dimensions, context
   * length and batch limits.
   *
   * @example
   * ```ts
   * const embeddingModelList =
   *   await client.embeddings.models.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<EmbeddingModelList> {
    return this._client.get('/v1/embeddings/models', options);
  }
}

export interface EmbeddingModelInfo {
  id: string;

  description: string;

  dimensions: number;

  input_types: Array<'query' | 'document'>;

  max_batch_size: number;

  max_context_tokens: number;

  max_total_tokens_per_request: number;

  reasoning_efforts: Array<string>;

  reasoning_tiers: Array<string>;

  schema_id: string | null;

  status: 'live' | 'preview' | 'planned';

  supports_reasoning: boolean;

  object?: 'model';

  open_weights?: boolean;

  owned_by?: 'papr-ai';
}

export interface EmbeddingModelList {
  data: Array<EmbeddingModelInfo>;

  object?: 'list';
}

export declare namespace Models {
  export { type EmbeddingModelInfo as EmbeddingModelInfo, type EmbeddingModelList as EmbeddingModelList };
}
