// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as DomainsAPI from '../../graph/domains';
import * as GraphAPI from '../../graph/graph';
import * as CatalogAPI from './catalog';
import { Catalog as CatalogAPICatalog, CatalogRefreshResponse, CatalogRetrieveResponse } from './catalog';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BandSchemas extends APIResource {
  catalog: CatalogAPI.Catalog = new CatalogAPI.Catalog(this._client);

  /**
   * Create a custom domain
   *
   * @example
   * ```ts
   * const bandSchema =
   *   await client.embeddings.bandSchemas.create({
   *     description: 'description',
   *     domain_id: 'domain_id',
   *     name: 'name',
   *     signals: [{ description: 'description', name: 'name' }],
   *   });
   * ```
   */
  create(body: BandSchemaCreateParams, options?: RequestOptions): APIPromise<BandSchemaCreateResponse> {
    return this._client.post('/v1/embeddings/band-schemas', { body, ...options });
  }

  /**
   * Get a single domain by id
   *
   * @example
   * ```ts
   * const bandSchema =
   *   await client.embeddings.bandSchemas.retrieve('domain_id');
   * ```
   */
  retrieve(domainID: string, options?: RequestOptions): APIPromise<BandSchemaRetrieveResponse> {
    return this._client.get(path`/v1/embeddings/band-schemas/${domainID}`, options);
  }

  /**
   * Update name, description, or signal_multipliers for a custom domain
   *
   * @example
   * ```ts
   * const bandSchema =
   *   await client.embeddings.bandSchemas.update('domain_id');
   * ```
   */
  update(
    domainID: string,
    body: BandSchemaUpdateParams,
    options?: RequestOptions,
  ): APIPromise<BandSchemaUpdateResponse> {
    return this._client.put(path`/v1/embeddings/band-schemas/${domainID}`, { body, ...options });
  }

  /**
   * List available domains (builtins + caller's custom domains)
   *
   * @example
   * ```ts
   * const bandSchemas =
   *   await client.embeddings.bandSchemas.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<BandSchemaListResponse> {
    return this._client.get('/v1/embeddings/band-schemas', options);
  }

  /**
   * Delete a custom domain
   *
   * @example
   * ```ts
   * const bandSchema =
   *   await client.embeddings.bandSchemas.delete('domain_id');
   * ```
   */
  delete(domainID: string, options?: RequestOptions): APIPromise<BandSchemaDeleteResponse> {
    return this._client.delete(path`/v1/embeddings/band-schemas/${domainID}`, options);
  }
}

export interface BandSchemaCreateResponse {
  description: string;

  domain_id: string;

  name: string;

  signals: Array<DomainsAPI.SignalField>;

  /**
   * True for built-in domains shipped with Papr (read-only).
   */
  builtin?: boolean;

  /**
   * Curated summary of what's in a domain's frequency space.
   */
  catalog?: BandSchemaCreateResponse.Catalog | null;

  /**
   * Buffered raw signals awaiting LLM clustering (internal).
   */
  catalog_buffer?: Array<DomainsAPI.CatalogBufferEntry>;

  /**
   * Catalog settings on a domain.
   */
  catalog_config?: BandSchemaCreateResponse.CatalogConfig | null;

  created_at?: string | null;

  /**
   * Namespace this domain belongs to, if any.
   */
  owner_namespace_id?: string | null;

  /**
   * Organization that owns this domain.
   */
  owner_organization_id?: string | null;

  owner_user_id?: string | null;

  /**
   * Workspace that owns this domain. Domains are scoped to workspace when set.
   */
  owner_workspace_id?: string | null;

  /**
   * Domain-scoped CAESAR-VIII routing overrides (stored on graph_domains).
   */
  routing_config?: GraphAPI.GraphDomainRoutingConfig | null;

  /**
   * Domain-level default signal multipliers (see GraphDomainCreate).
   */
  signal_multipliers?: { [key: string]: number } | null;
}

export namespace BandSchemaCreateResponse {
  /**
   * Curated summary of what's in a domain's frequency space.
   */
  export interface Catalog {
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
   * Catalog settings on a domain.
   */
  export interface CatalogConfig {
    /**
     * Whether to auto-accumulate signals on transform.
     */
    enabled?: boolean;

    /**
     * Run LLM clustering after this many buffered entries.
     */
    refresh_every_n?: number;
  }
}

export interface BandSchemaRetrieveResponse {
  description: string;

  domain_id: string;

  name: string;

  signals: Array<DomainsAPI.SignalField>;

  /**
   * True for built-in domains shipped with Papr (read-only).
   */
  builtin?: boolean;

  /**
   * Curated summary of what's in a domain's frequency space.
   */
  catalog?: BandSchemaRetrieveResponse.Catalog | null;

  /**
   * Buffered raw signals awaiting LLM clustering (internal).
   */
  catalog_buffer?: Array<DomainsAPI.CatalogBufferEntry>;

  /**
   * Catalog settings on a domain.
   */
  catalog_config?: BandSchemaRetrieveResponse.CatalogConfig | null;

  created_at?: string | null;

  /**
   * Namespace this domain belongs to, if any.
   */
  owner_namespace_id?: string | null;

  /**
   * Organization that owns this domain.
   */
  owner_organization_id?: string | null;

  owner_user_id?: string | null;

  /**
   * Workspace that owns this domain. Domains are scoped to workspace when set.
   */
  owner_workspace_id?: string | null;

  /**
   * Domain-scoped CAESAR-VIII routing overrides (stored on graph_domains).
   */
  routing_config?: GraphAPI.GraphDomainRoutingConfig | null;

  /**
   * Domain-level default signal multipliers (see GraphDomainCreate).
   */
  signal_multipliers?: { [key: string]: number } | null;
}

export namespace BandSchemaRetrieveResponse {
  /**
   * Curated summary of what's in a domain's frequency space.
   */
  export interface Catalog {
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
   * Catalog settings on a domain.
   */
  export interface CatalogConfig {
    /**
     * Whether to auto-accumulate signals on transform.
     */
    enabled?: boolean;

    /**
     * Run LLM clustering after this many buffered entries.
     */
    refresh_every_n?: number;
  }
}

export interface BandSchemaUpdateResponse {
  description: string;

  domain_id: string;

  name: string;

  signals: Array<DomainsAPI.SignalField>;

  /**
   * True for built-in domains shipped with Papr (read-only).
   */
  builtin?: boolean;

  /**
   * Curated summary of what's in a domain's frequency space.
   */
  catalog?: BandSchemaUpdateResponse.Catalog | null;

  /**
   * Buffered raw signals awaiting LLM clustering (internal).
   */
  catalog_buffer?: Array<DomainsAPI.CatalogBufferEntry>;

  /**
   * Catalog settings on a domain.
   */
  catalog_config?: BandSchemaUpdateResponse.CatalogConfig | null;

  created_at?: string | null;

  /**
   * Namespace this domain belongs to, if any.
   */
  owner_namespace_id?: string | null;

  /**
   * Organization that owns this domain.
   */
  owner_organization_id?: string | null;

  owner_user_id?: string | null;

  /**
   * Workspace that owns this domain. Domains are scoped to workspace when set.
   */
  owner_workspace_id?: string | null;

  /**
   * Domain-scoped CAESAR-VIII routing overrides (stored on graph_domains).
   */
  routing_config?: GraphAPI.GraphDomainRoutingConfig | null;

  /**
   * Domain-level default signal multipliers (see GraphDomainCreate).
   */
  signal_multipliers?: { [key: string]: number } | null;
}

export namespace BandSchemaUpdateResponse {
  /**
   * Curated summary of what's in a domain's frequency space.
   */
  export interface Catalog {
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
   * Catalog settings on a domain.
   */
  export interface CatalogConfig {
    /**
     * Whether to auto-accumulate signals on transform.
     */
    enabled?: boolean;

    /**
     * Run LLM clustering after this many buffered entries.
     */
    refresh_every_n?: number;
  }
}

export interface BandSchemaListResponse {
  domains: Array<BandSchemaListResponse.Domain>;
}

export namespace BandSchemaListResponse {
  export interface Domain {
    description: string;

    domain_id: string;

    name: string;

    signals: Array<DomainsAPI.SignalField>;

    /**
     * True for built-in domains shipped with Papr (read-only).
     */
    builtin?: boolean;

    /**
     * Curated summary of what's in a domain's frequency space.
     */
    catalog?: Domain.Catalog | null;

    /**
     * Buffered raw signals awaiting LLM clustering (internal).
     */
    catalog_buffer?: Array<DomainsAPI.CatalogBufferEntry>;

    /**
     * Catalog settings on a domain.
     */
    catalog_config?: Domain.CatalogConfig | null;

    created_at?: string | null;

    /**
     * Namespace this domain belongs to, if any.
     */
    owner_namespace_id?: string | null;

    /**
     * Organization that owns this domain.
     */
    owner_organization_id?: string | null;

    owner_user_id?: string | null;

    /**
     * Workspace that owns this domain. Domains are scoped to workspace when set.
     */
    owner_workspace_id?: string | null;

    /**
     * Domain-scoped CAESAR-VIII routing overrides (stored on graph_domains).
     */
    routing_config?: GraphAPI.GraphDomainRoutingConfig | null;

    /**
     * Domain-level default signal multipliers (see GraphDomainCreate).
     */
    signal_multipliers?: { [key: string]: number } | null;
  }

  export namespace Domain {
    /**
     * Curated summary of what's in a domain's frequency space.
     */
    export interface Catalog {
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
     * Catalog settings on a domain.
     */
    export interface CatalogConfig {
      /**
       * Whether to auto-accumulate signals on transform.
       */
      enabled?: boolean;

      /**
       * Run LLM clustering after this many buffered entries.
       */
      refresh_every_n?: number;
    }
  }
}

export interface BandSchemaDeleteResponse {
  deleted: boolean;

  domain_id: string;
}

export interface BandSchemaCreateParams {
  /**
   * What this domain models.
   */
  description: string;

  /**
   * Custom id, e.g. 'acme:support_tickets:1.0.0'.
   */
  domain_id: string;

  /**
   * Human-readable domain name.
   */
  name: string;

  /**
   * Per-domain signal definitions.
   */
  signals: Array<DomainsAPI.SignalField>;

  /**
   * Catalog settings on a domain.
   */
  catalog_config?: BandSchemaCreateParams.CatalogConfig | null;

  /**
   * Domain-scoped CAESAR-VIII routing overrides (stored on graph_domains).
   */
  routing_config?: GraphAPI.GraphDomainRoutingConfig | null;

  /**
   * Domain-level default signal weight multipliers. Applied automatically on every
   * rerank/search request for this domain (unless the caller supplies their own
   * signal_multipliers, which take priority). Keys are field names (e.g.
   * 'key_claim') or Hz-strings (e.g. '70.0'). Values: 0.0 = disable band, 1.0 =
   * unchanged, 2.0 = 2× boost.
   */
  signal_multipliers?: { [key: string]: number } | null;
}

export namespace BandSchemaCreateParams {
  /**
   * Catalog settings on a domain.
   */
  export interface CatalogConfig {
    /**
     * Whether to auto-accumulate signals on transform.
     */
    enabled?: boolean;

    /**
     * Run LLM clustering after this many buffered entries.
     */
    refresh_every_n?: number;
  }
}

export interface BandSchemaUpdateParams {
  /**
   * Catalog settings on a domain.
   */
  catalog_config?: BandSchemaUpdateParams.CatalogConfig | null;

  /**
   * Updated description.
   */
  description?: string | null;

  /**
   * Updated human-readable name.
   */
  name?: string | null;

  /**
   * Domain-scoped CAESAR-VIII routing overrides (stored on graph_domains).
   */
  routing_config?: GraphAPI.GraphDomainRoutingConfig | null;

  /**
   * Replace the domain-level signal_multipliers entirely. Pass an empty dict {} to
   * clear all multipliers. Omit the field to leave existing multipliers unchanged.
   */
  signal_multipliers?: { [key: string]: number } | null;
}

export namespace BandSchemaUpdateParams {
  /**
   * Catalog settings on a domain.
   */
  export interface CatalogConfig {
    /**
     * Whether to auto-accumulate signals on transform.
     */
    enabled?: boolean;

    /**
     * Run LLM clustering after this many buffered entries.
     */
    refresh_every_n?: number;
  }
}

BandSchemas.Catalog = CatalogAPICatalog;

export declare namespace BandSchemas {
  export {
    type BandSchemaCreateResponse as BandSchemaCreateResponse,
    type BandSchemaRetrieveResponse as BandSchemaRetrieveResponse,
    type BandSchemaUpdateResponse as BandSchemaUpdateResponse,
    type BandSchemaListResponse as BandSchemaListResponse,
    type BandSchemaDeleteResponse as BandSchemaDeleteResponse,
    type BandSchemaCreateParams as BandSchemaCreateParams,
    type BandSchemaUpdateParams as BandSchemaUpdateParams,
  };

  export {
    CatalogAPICatalog as Catalog,
    type CatalogRetrieveResponse as CatalogRetrieveResponse,
    type CatalogRefreshResponse as CatalogRefreshResponse,
  };
}
