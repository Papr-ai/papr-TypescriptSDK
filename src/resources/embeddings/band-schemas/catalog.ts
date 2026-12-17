// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as DomainsAPI from '../../graph/domains';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Catalog extends APIResource {
  /**
   * Return the LLM-curated catalog showing what signal values exist in this domain.
   *
   * The catalog is built incrementally from transform calls. It contains:
   *
   * - entity_clusters: semantically-grouped entity values
   * - relationship_patterns: clustered relationship types
   * - signal_value_counts: raw per-band value frequencies
   * - domain_distribution: per-band document counts
   * - total_documents: total transforms processed
   *
   * @example
   * ```ts
   * const catalog =
   *   await client.embeddings.bandSchemas.catalog.retrieve(
   *     'domain_id',
   *   );
   * ```
   */
  retrieve(domainID: string, options?: RequestOptions): APIPromise<CatalogRetrieveResponse> {
    return this._client.get(path`/v1/embeddings/band-schemas/${domainID}/catalog`, options);
  }

  /**
   * Process any buffered signal values through LLM clustering.
   *
   * This merges raw signal values from recent transform calls into semantic
   * clusters. Normally happens automatically every N transforms, but this endpoint
   * lets you trigger it on-demand.
   *
   * @example
   * ```ts
   * const response =
   *   await client.embeddings.bandSchemas.catalog.refresh(
   *     'domain_id',
   *   );
   * ```
   */
  refresh(domainID: string, options?: RequestOptions): APIPromise<CatalogRefreshResponse> {
    return this._client.post(path`/v1/embeddings/band-schemas/${domainID}/catalog/refresh`, options);
  }
}

/**
 * Curated summary of what's in a domain's frequency space.
 */
export interface CatalogRetrieveResponse {
  /**
   * Signal band name -> total doc count.
   */
  domain_distribution?: { [key: string]: number };

  entity_clusters?: Array<DomainsAPI.CatalogEntityCluster>;

  /**
   * ISO timestamp of last LLM clustering run.
   */
  last_refreshed?: string | null;

  /**
   * ISO timestamp of last buffer append.
   */
  last_updated?: string | null;

  relationship_patterns?: Array<DomainsAPI.CatalogRelationshipPattern>;

  /**
   * Per-band raw value counts, e.g. {'domain': {'Health': 500, 'Tech': 200}}.
   */
  signal_value_counts?: { [key: string]: { [key: string]: number } };

  /**
   * Total transforms processed.
   */
  total_documents?: number;
}

/**
 * Curated summary of what's in a domain's frequency space.
 */
export interface CatalogRefreshResponse {
  /**
   * Signal band name -> total doc count.
   */
  domain_distribution?: { [key: string]: number };

  entity_clusters?: Array<DomainsAPI.CatalogEntityCluster>;

  /**
   * ISO timestamp of last LLM clustering run.
   */
  last_refreshed?: string | null;

  /**
   * ISO timestamp of last buffer append.
   */
  last_updated?: string | null;

  relationship_patterns?: Array<DomainsAPI.CatalogRelationshipPattern>;

  /**
   * Per-band raw value counts, e.g. {'domain': {'Health': 500, 'Tech': 200}}.
   */
  signal_value_counts?: { [key: string]: { [key: string]: number } };

  /**
   * Total transforms processed.
   */
  total_documents?: number;
}

export declare namespace Catalog {
  export {
    type CatalogRetrieveResponse as CatalogRetrieveResponse,
    type CatalogRefreshResponse as CatalogRefreshResponse,
  };
}
