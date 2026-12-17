// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Batches extends APIResource {
  /**
   * Create an asynchronous batch embedding job
   *
   * @example
   * ```ts
   * const batch = await client.embeddings.batches.create({
   *   input_uri: 'input_uri',
   *   models: ['string'],
   * });
   * ```
   */
  create(body: BatchCreateParams, options?: RequestOptions): APIPromise<BatchCreateResponse> {
    return this._client.post('/v1/embeddings/batches', { body, ...options });
  }

  /**
   * Status and progress of a batch embedding job
   *
   * @example
   * ```ts
   * const batch = await client.embeddings.batches.retrieve(
   *   'job_id',
   * );
   * ```
   */
  retrieve(jobID: string, options?: RequestOptions): APIPromise<BatchRetrieveResponse> {
    return this._client.get(path`/v1/embeddings/batches/${jobID}`, options);
  }

  /**
   * Cancel a batch embedding job (finished shards are kept)
   *
   * @example
   * ```ts
   * const response = await client.embeddings.batches.cancel(
   *   'job_id',
   * );
   * ```
   */
  cancel(jobID: string, options?: RequestOptions): APIPromise<BatchCancelResponse> {
    return this._client.delete(path`/v1/embeddings/batches/${jobID}`, options);
  }

  /**
   * Models available to batch jobs
   *
   * @example
   * ```ts
   * const response =
   *   await client.embeddings.batches.listModels();
   * ```
   */
  listModels(options?: RequestOptions): APIPromise<BatchListModelsResponse> {
    return this._client.get('/v1/embeddings/batches/models', options);
  }
}

export interface BatchEmbeddingRequest {
  /**
   * gs://bucket/path.jsonl, one {"id", "text"} object per line. The batch service
   * account needs read access.
   */
  input_uri: string;

  /**
   * Models to run over the same input, e.g. papr-embed-code-1-4b,
   * papr-embed-code-1-0.6b, qwen3-embedding-4b. Each produces its own output set.
   */
  models: Array<string>;

  input_type?: 'document' | 'query';

  instruction?: string | null;

  /**
   * Truncate each text to this many tokens.
   */
  max_tokens?: number;

  output_dtype?: 'float16' | 'float32';

  /**
   * Compute precision. bfloat16 is ~3x faster; float32 reproduces the published
   * scores bit-for-bit.
   */
  precision?: 'bfloat16' | 'float32';

  /**
   * Rows per resumable unit. Smaller = less work lost to a preemption, more objects
   * in GCS.
   */
  shard_rows?: number;

  /**
   * Internal testing: simulate a spot preemption after this many finished shards
   * (first attempt only).
   */
  test_preempt_after?: number;
}

export type BatchCreateResponse = { [key: string]: unknown };

export type BatchRetrieveResponse = { [key: string]: unknown };

export type BatchCancelResponse = { [key: string]: unknown };

export type BatchListModelsResponse = { [key: string]: unknown };

export interface BatchCreateParams {
  /**
   * gs://bucket/path.jsonl, one {"id", "text"} object per line. The batch service
   * account needs read access.
   */
  input_uri: string;

  /**
   * Models to run over the same input, e.g. papr-embed-code-1-4b,
   * papr-embed-code-1-0.6b, qwen3-embedding-4b. Each produces its own output set.
   */
  models: Array<string>;

  input_type?: 'document' | 'query';

  instruction?: string | null;

  /**
   * Truncate each text to this many tokens.
   */
  max_tokens?: number;

  output_dtype?: 'float16' | 'float32';

  /**
   * Compute precision. bfloat16 is ~3x faster; float32 reproduces the published
   * scores bit-for-bit.
   */
  precision?: 'bfloat16' | 'float32';

  /**
   * Rows per resumable unit. Smaller = less work lost to a preemption, more objects
   * in GCS.
   */
  shard_rows?: number;

  /**
   * Internal testing: simulate a spot preemption after this many finished shards
   * (first attempt only).
   */
  test_preempt_after?: number;
}

export declare namespace Batches {
  export {
    type BatchEmbeddingRequest as BatchEmbeddingRequest,
    type BatchCreateResponse as BatchCreateResponse,
    type BatchRetrieveResponse as BatchRetrieveResponse,
    type BatchCancelResponse as BatchCancelResponse,
    type BatchListModelsResponse as BatchListModelsResponse,
    type BatchCreateParams as BatchCreateParams,
  };
}
