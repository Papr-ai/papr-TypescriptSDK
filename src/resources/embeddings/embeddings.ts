// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as BatchesAPI from './batches';
import {
  BatchCancelResponse,
  BatchCreateParams,
  BatchCreateResponse,
  BatchEmbeddingRequest,
  BatchListModelsResponse,
  BatchRetrieveResponse,
  Batches,
} from './batches';
import * as ModelsAPI from './models';
import { EmbeddingModelInfo, EmbeddingModelList, Models } from './models';
import * as BandSchemasAPI from './band-schemas/band-schemas';
import {
  BandSchemaCreateParams,
  BandSchemaCreateResponse,
  BandSchemaDeleteResponse,
  BandSchemaListResponse,
  BandSchemaRetrieveResponse,
  BandSchemaUpdateParams,
  BandSchemaUpdateResponse,
  BandSchemas,
} from './band-schemas/band-schemas';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Embeddings extends APIResource {
  models: ModelsAPI.Models = new ModelsAPI.Models(this._client);
  batches: BatchesAPI.Batches = new BatchesAPI.Batches(this._client);
  bandSchemas: BandSchemasAPI.BandSchemas = new BandSchemasAPI.BandSchemas(this._client);

  /**
   * Embed one text or a batch with a Papr embedding model. Synchronous, for up to
   * `max_batch_size` texts per call.
   *
   * **Models** (GET /v1/embeddings/models for live limits):
   *
   * - `papr-embed-code-1-4b` (2560 dims) and `papr-embed-code-1-0.6b` (1024 dims):
   *   plain text embeddings, strong on code and technical text, 8,192-token context.
   * - `papr-embed-schema-1-4b` and `papr-embed-schema-1-0.6b`: schema-aware
   *   embeddings that also encode the structured dimensions of a band schema
   *   (`band_schema_id`), for retrieval that matches _why_ two texts are similar.
   *
   * **Queries vs documents:** embed what you index with `input_type: "document"` and
   * searches with `input_type: "query"` plus an `instruction`. Vectors are
   * L2-normalised, so rank by dot product.
   *
   * **Errors:** `413` when a request exceeds `max_total_tokens_per_request` (split
   * the batch), `429` with `Retry-After` when capacity is saturated. Inputs longer
   * than the context are truncated and counted in `usage.truncated_inputs`. Billed
   * per token (`usage.total_tokens`).
   *
   * @example
   * ```ts
   * const embeddingResponse = await client.embeddings.create({
   *   input: ['def add(a, b): return a + b'],
   *   input_type: 'document',
   * });
   * ```
   */
  create(body: EmbeddingCreateParams, options?: RequestOptions): APIPromise<EmbeddingResponse> {
    return this._client.post('/v1/embeddings', { body, ...options });
  }
}

export interface EmbeddingData {
  /**
   * L2-normalised vector; dot product = cosine similarity.
   */
  embedding: Array<number>;

  /**
   * Position of the input this vector belongs to.
   */
  index: number;

  object?: 'embedding';
}

export interface EmbeddingRequest {
  /**
   * One text or up to `max_batch_size` texts (see /v1/embeddings/models).
   */
  input: string | Array<string>;

  /**
   * `query` for search queries (requires `instruction`), `document` for the texts
   * you index.
   */
  input_type: 'query' | 'document';

  /**
   * Schema models only: the band schema to encode against, e.g.
   * `code_search:cosqa:2.0.0`. List them at GET /v1/embeddings/band-schemas.
   */
  band_schema_id?: string | null;

  /**
   * Required when `input_type` is `query`: the task prepended to each query, e.g.
   * "Given a code search query, retrieve relevant code snippets". Send "" to embed
   * bare. Not allowed for documents.
   */
  instruction?: string | null;

  /**
   * Model id from GET /v1/embeddings/models. `papr-embed-code-1-*` returns plain
   * text embeddings; `papr-embed-schema-1-*` returns schema-aware embeddings (set
   * `band_schema_id`).
   */
  model?: string;

  /**
   * Live-teacher band generation. Provider-neutral by design.
   */
  reasoning?: ReasoningOptions | null;

  /**
   * @deprecated Deprecated alias of `band_schema_id`.
   */
  schema_id?: string | null;

  /**
   * Schema models only: how the bands are combined into the returned vector.
   */
  scoring?: 'concat' | 'chamfer';
}

export interface EmbeddingResponse {
  data: Array<EmbeddingData>;

  meta: { [key: string]: unknown };

  model: string;

  usage: EmbeddingUsage;

  object?: 'list';
}

export interface EmbeddingUsage {
  input_count: number;

  max_input_tokens?: number;

  reasoning_units?: number;

  total_tokens?: number;

  truncated_inputs?: number;
}

/**
 * Live-teacher band generation. Provider-neutral by design.
 */
export interface ReasoningOptions {
  effort?: 'low' | 'medium' | 'high' | 'max';

  tier?: 'swift' | 'balanced' | 'frontier';
}

export interface EmbeddingCreateParams {
  /**
   * One text or up to `max_batch_size` texts (see /v1/embeddings/models).
   */
  input: string | Array<string>;

  /**
   * `query` for search queries (requires `instruction`), `document` for the texts
   * you index.
   */
  input_type: 'query' | 'document';

  /**
   * Schema models only: the band schema to encode against, e.g.
   * `code_search:cosqa:2.0.0`. List them at GET /v1/embeddings/band-schemas.
   */
  band_schema_id?: string | null;

  /**
   * Required when `input_type` is `query`: the task prepended to each query, e.g.
   * "Given a code search query, retrieve relevant code snippets". Send "" to embed
   * bare. Not allowed for documents.
   */
  instruction?: string | null;

  /**
   * Model id from GET /v1/embeddings/models. `papr-embed-code-1-*` returns plain
   * text embeddings; `papr-embed-schema-1-*` returns schema-aware embeddings (set
   * `band_schema_id`).
   */
  model?: string;

  /**
   * Live-teacher band generation. Provider-neutral by design.
   */
  reasoning?: ReasoningOptions | null;

  /**
   * @deprecated Deprecated alias of `band_schema_id`.
   */
  schema_id?: string | null;

  /**
   * Schema models only: how the bands are combined into the returned vector.
   */
  scoring?: 'concat' | 'chamfer';
}

Embeddings.Models = Models;
Embeddings.Batches = Batches;
Embeddings.BandSchemas = BandSchemas;

export declare namespace Embeddings {
  export {
    type EmbeddingData as EmbeddingData,
    type EmbeddingRequest as EmbeddingRequest,
    type EmbeddingResponse as EmbeddingResponse,
    type EmbeddingUsage as EmbeddingUsage,
    type ReasoningOptions as ReasoningOptions,
    type EmbeddingCreateParams as EmbeddingCreateParams,
  };

  export {
    Models as Models,
    type EmbeddingModelInfo as EmbeddingModelInfo,
    type EmbeddingModelList as EmbeddingModelList,
  };

  export {
    Batches as Batches,
    type BatchEmbeddingRequest as BatchEmbeddingRequest,
    type BatchCreateResponse as BatchCreateResponse,
    type BatchRetrieveResponse as BatchRetrieveResponse,
    type BatchCancelResponse as BatchCancelResponse,
    type BatchListModelsResponse as BatchListModelsResponse,
    type BatchCreateParams as BatchCreateParams,
  };

  export {
    BandSchemas as BandSchemas,
    type BandSchemaCreateResponse as BandSchemaCreateResponse,
    type BandSchemaRetrieveResponse as BandSchemaRetrieveResponse,
    type BandSchemaUpdateResponse as BandSchemaUpdateResponse,
    type BandSchemaListResponse as BandSchemaListResponse,
    type BandSchemaDeleteResponse as BandSchemaDeleteResponse,
    type BandSchemaCreateParams as BandSchemaCreateParams,
    type BandSchemaUpdateParams as BandSchemaUpdateParams,
  };
}
