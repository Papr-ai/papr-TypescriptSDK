// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { McpOptions } from './options';

export type SdkMethod = {
  clientCallName: string;
  fullyQualifiedName: string;
  httpMethod?: 'get' | 'post' | 'put' | 'patch' | 'delete' | 'query';
  httpPath?: string;
};

export const sdkMethods: SdkMethod[] = [
  {
    clientCallName: 'client.user.create',
    fullyQualifiedName: 'user.create',
    httpMethod: 'post',
    httpPath: '/v1/user',
  },
  {
    clientCallName: 'client.user.update',
    fullyQualifiedName: 'user.update',
    httpMethod: 'put',
    httpPath: '/v1/user/{user_id}',
  },
  {
    clientCallName: 'client.user.list',
    fullyQualifiedName: 'user.list',
    httpMethod: 'get',
    httpPath: '/v1/user',
  },
  {
    clientCallName: 'client.user.delete',
    fullyQualifiedName: 'user.delete',
    httpMethod: 'delete',
    httpPath: '/v1/user/{user_id}',
  },
  {
    clientCallName: 'client.user.createBatch',
    fullyQualifiedName: 'user.createBatch',
    httpMethod: 'post',
    httpPath: '/v1/user/batch',
  },
  {
    clientCallName: 'client.user.get',
    fullyQualifiedName: 'user.get',
    httpMethod: 'get',
    httpPath: '/v1/user/{user_id}',
  },
  {
    clientCallName: 'client.memory.update',
    fullyQualifiedName: 'memory.update',
    httpMethod: 'put',
    httpPath: '/v1/memory/{memory_id}',
  },
  {
    clientCallName: 'client.memory.delete',
    fullyQualifiedName: 'memory.delete',
    httpMethod: 'delete',
    httpPath: '/v1/memory/{memory_id}',
  },
  {
    clientCallName: 'client.memory.add',
    fullyQualifiedName: 'memory.add',
    httpMethod: 'post',
    httpPath: '/v1/memory',
  },
  {
    clientCallName: 'client.memory.addBatch',
    fullyQualifiedName: 'memory.addBatch',
    httpMethod: 'post',
    httpPath: '/v1/memory/batch',
  },
  {
    clientCallName: 'client.memory.deleteAll',
    fullyQualifiedName: 'memory.deleteAll',
    httpMethod: 'delete',
    httpPath: '/v1/memory/all',
  },
  {
    clientCallName: 'client.memory.get',
    fullyQualifiedName: 'memory.get',
    httpMethod: 'get',
    httpPath: '/v1/memory/{memory_id}',
  },
  {
    clientCallName: 'client.memory.retrieveBatchStatus',
    fullyQualifiedName: 'memory.retrieveBatchStatus',
    httpMethod: 'get',
    httpPath: '/v1/memory/batch/status/{batch_id}',
  },
  {
    clientCallName: 'client.memory.retrieveStatus',
    fullyQualifiedName: 'memory.retrieveStatus',
    httpMethod: 'get',
    httpPath: '/v1/memory/status/{memory_id}',
  },
  {
    clientCallName: 'client.memory.search',
    fullyQualifiedName: 'memory.search',
    httpMethod: 'post',
    httpPath: '/v1/memory/search',
  },
  {
    clientCallName: 'client.feedback.getByID',
    fullyQualifiedName: 'feedback.getByID',
    httpMethod: 'get',
    httpPath: '/v1/feedback/{feedback_id}',
  },
  {
    clientCallName: 'client.feedback.submit',
    fullyQualifiedName: 'feedback.submit',
    httpMethod: 'post',
    httpPath: '/v1/feedback',
  },
  {
    clientCallName: 'client.feedback.submitBatch',
    fullyQualifiedName: 'feedback.submitBatch',
    httpMethod: 'post',
    httpPath: '/v1/feedback/batch',
  },
  {
    clientCallName: 'client.document.cancelProcessing',
    fullyQualifiedName: 'document.cancelProcessing',
    httpMethod: 'delete',
    httpPath: '/v1/document/{upload_id}',
  },
  {
    clientCallName: 'client.document.getStatus',
    fullyQualifiedName: 'document.getStatus',
    httpMethod: 'get',
    httpPath: '/v1/document/status/{upload_id}',
  },
  {
    clientCallName: 'client.document.upload',
    fullyQualifiedName: 'document.upload',
    httpMethod: 'post',
    httpPath: '/v1/document',
  },
  {
    clientCallName: 'client.schemas.create',
    fullyQualifiedName: 'schemas.create',
    httpMethod: 'post',
    httpPath: '/v1/schemas',
  },
  {
    clientCallName: 'client.schemas.retrieve',
    fullyQualifiedName: 'schemas.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/schemas/{schema_id}',
  },
  {
    clientCallName: 'client.schemas.update',
    fullyQualifiedName: 'schemas.update',
    httpMethod: 'put',
    httpPath: '/v1/schemas/{schema_id}',
  },
  {
    clientCallName: 'client.schemas.list',
    fullyQualifiedName: 'schemas.list',
    httpMethod: 'get',
    httpPath: '/v1/schemas',
  },
  {
    clientCallName: 'client.schemas.delete',
    fullyQualifiedName: 'schemas.delete',
    httpMethod: 'delete',
    httpPath: '/v1/schemas/{schema_id}',
  },
  {
    clientCallName: 'client.graphql.playground',
    fullyQualifiedName: 'graphql.playground',
    httpMethod: 'get',
    httpPath: '/v1/graphql',
  },
  {
    clientCallName: 'client.graphql.query',
    fullyQualifiedName: 'graphql.query',
    httpMethod: 'post',
    httpPath: '/v1/graphql',
  },
  {
    clientCallName: 'client.messages.store',
    fullyQualifiedName: 'messages.store',
    httpMethod: 'post',
    httpPath: '/v1/messages',
  },
  {
    clientCallName: 'client.messages.sessions.update',
    fullyQualifiedName: 'messages.sessions.update',
    httpMethod: 'patch',
    httpPath: '/v1/messages/sessions/{session_id}',
  },
  {
    clientCallName: 'client.messages.sessions.compress',
    fullyQualifiedName: 'messages.sessions.compress',
    httpMethod: 'get',
    httpPath: '/v1/messages/sessions/{session_id}/compress',
  },
  {
    clientCallName: 'client.messages.sessions.process',
    fullyQualifiedName: 'messages.sessions.process',
    httpMethod: 'post',
    httpPath: '/v1/messages/sessions/{session_id}/process',
  },
  {
    clientCallName: 'client.messages.sessions.retrieveHistory',
    fullyQualifiedName: 'messages.sessions.retrieveHistory',
    httpMethod: 'get',
    httpPath: '/v1/messages/sessions/{session_id}',
  },
  {
    clientCallName: 'client.messages.sessions.retrieveStatus',
    fullyQualifiedName: 'messages.sessions.retrieveStatus',
    httpMethod: 'get',
    httpPath: '/v1/messages/sessions/{session_id}/status',
  },
  {
    clientCallName: 'client.omo.exportMemories',
    fullyQualifiedName: 'omo.exportMemories',
    httpMethod: 'post',
    httpPath: '/v1/omo/export',
  },
  {
    clientCallName: 'client.omo.exportMemoriesAsJson',
    fullyQualifiedName: 'omo.exportMemoriesAsJson',
    httpMethod: 'get',
    httpPath: '/v1/omo/export.json',
  },
  {
    clientCallName: 'client.omo.importMemories',
    fullyQualifiedName: 'omo.importMemories',
    httpMethod: 'post',
    httpPath: '/v1/omo/import',
  },
  {
    clientCallName: 'client.sync.getDelta',
    fullyQualifiedName: 'sync.getDelta',
    httpMethod: 'get',
    httpPath: '/v1/sync/delta',
  },
  {
    clientCallName: 'client.sync.getTiers',
    fullyQualifiedName: 'sync.getTiers',
    httpMethod: 'post',
    httpPath: '/v1/sync/tiers',
  },
  {
    clientCallName: 'client.namespace.create',
    fullyQualifiedName: 'namespace.create',
    httpMethod: 'post',
    httpPath: '/v1/namespace',
  },
  {
    clientCallName: 'client.namespace.retrieve',
    fullyQualifiedName: 'namespace.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/namespace/{namespace_id}',
  },
  {
    clientCallName: 'client.namespace.update',
    fullyQualifiedName: 'namespace.update',
    httpMethod: 'put',
    httpPath: '/v1/namespace/{namespace_id}',
  },
  {
    clientCallName: 'client.namespace.list',
    fullyQualifiedName: 'namespace.list',
    httpMethod: 'get',
    httpPath: '/v1/namespace',
  },
  {
    clientCallName: 'client.namespace.delete',
    fullyQualifiedName: 'namespace.delete',
    httpMethod: 'delete',
    httpPath: '/v1/namespace/{namespace_id}',
  },
  {
    clientCallName: 'client.namespace.createAPIKey',
    fullyQualifiedName: 'namespace.createAPIKey',
    httpMethod: 'post',
    httpPath: '/v1/namespace/{namespace_id}/api-keys',
  },
  {
    clientCallName: 'client.namespace.instance.retrieve',
    fullyQualifiedName: 'namespace.instance.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/namespace/{namespace_id}/instance',
  },
  {
    clientCallName: 'client.namespace.instance.update',
    fullyQualifiedName: 'namespace.instance.update',
    httpMethod: 'put',
    httpPath: '/v1/namespace/{namespace_id}/instance',
  },
  {
    clientCallName: 'client.namespace.instance.delete',
    fullyQualifiedName: 'namespace.instance.delete',
    httpMethod: 'delete',
    httpPath: '/v1/namespace/{namespace_id}/instance',
  },
  {
    clientCallName: 'client.organization.instance.retrieve',
    fullyQualifiedName: 'organization.instance.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/organization/instance',
  },
  {
    clientCallName: 'client.organization.instance.update',
    fullyQualifiedName: 'organization.instance.update',
    httpMethod: 'put',
    httpPath: '/v1/organization/instance',
  },
  {
    clientCallName: 'client.organization.instance.delete',
    fullyQualifiedName: 'organization.instance.delete',
    httpMethod: 'delete',
    httpPath: '/v1/organization/instance',
  },
  {
    clientCallName: 'client.ai.getUsage',
    fullyQualifiedName: 'ai.getUsage',
    httpMethod: 'get',
    httpPath: '/v1/ai/usage',
  },
  {
    clientCallName: 'client.ai.openai.createResponse',
    fullyQualifiedName: 'ai.openai.createResponse',
    httpMethod: 'post',
    httpPath: '/v1/ai/openai/responses',
  },
  {
    clientCallName: 'client.ai.openai.chat.createCompletion',
    fullyQualifiedName: 'ai.openai.chat.createCompletion',
    httpMethod: 'post',
    httpPath: '/v1/ai/openai/chat/completions',
  },
  {
    clientCallName: 'client.ai.anthropic.sendMessage',
    fullyQualifiedName: 'ai.anthropic.sendMessage',
    httpMethod: 'post',
    httpPath: '/v1/ai/anthropic/messages',
  },
  {
    clientCallName: 'client.ai.google.models.generateContent',
    fullyQualifiedName: 'ai.google.models.generateContent',
    httpMethod: 'post',
    httpPath: '/v1/ai/google/models/{model_id}:generateContent',
  },
  {
    clientCallName: 'client.ai.google.models.streamGenerateContent',
    fullyQualifiedName: 'ai.google.models.streamGenerateContent',
    httpMethod: 'post',
    httpPath: '/v1/ai/google/models/{model_id}:streamGenerateContent',
  },
  {
    clientCallName: 'client.telemetry.trackEvent',
    fullyQualifiedName: 'telemetry.trackEvent',
    httpMethod: 'post',
    httpPath: '/v1/telemetry/events',
  },
  {
    clientCallName: 'client.login.initiate',
    fullyQualifiedName: 'login.initiate',
    httpMethod: 'get',
    httpPath: '/login',
  },
  {
    clientCallName: 'client.callback.process',
    fullyQualifiedName: 'callback.process',
    httpMethod: 'get',
    httpPath: '/callback',
  },
  {
    clientCallName: 'client.token.create',
    fullyQualifiedName: 'token.create',
    httpMethod: 'post',
    httpPath: '/token',
  },
  {
    clientCallName: 'client.me.retrieve',
    fullyQualifiedName: 'me.retrieve',
    httpMethod: 'get',
    httpPath: '/me',
  },
  {
    clientCallName: 'client.logout.perform',
    fullyQualifiedName: 'logout.perform',
    httpMethod: 'get',
    httpPath: '/logout',
  },
  {
    clientCallName: 'client.graph.rerank',
    fullyQualifiedName: 'graph.rerank',
    httpMethod: 'post',
    httpPath: '/v1/graph/rerank',
  },
  {
    clientCallName: 'client.graph.transform',
    fullyQualifiedName: 'graph.transform',
    httpMethod: 'post',
    httpPath: '/v1/graph/transform',
  },
  {
    clientCallName: 'client.graph.domains.create',
    fullyQualifiedName: 'graph.domains.create',
    httpMethod: 'post',
    httpPath: '/v1/graph/domains',
  },
  {
    clientCallName: 'client.graph.domains.retrieve',
    fullyQualifiedName: 'graph.domains.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/graph/domains/{domain_id}',
  },
  {
    clientCallName: 'client.graph.domains.update',
    fullyQualifiedName: 'graph.domains.update',
    httpMethod: 'put',
    httpPath: '/v1/graph/domains/{domain_id}',
  },
  {
    clientCallName: 'client.graph.domains.list',
    fullyQualifiedName: 'graph.domains.list',
    httpMethod: 'get',
    httpPath: '/v1/graph/domains',
  },
  {
    clientCallName: 'client.graph.domains.delete',
    fullyQualifiedName: 'graph.domains.delete',
    httpMethod: 'delete',
    httpPath: '/v1/graph/domains/{domain_id}',
  },
  {
    clientCallName: 'client.embeddings.create',
    fullyQualifiedName: 'embeddings.create',
    httpMethod: 'post',
    httpPath: '/v1/embeddings',
  },
  {
    clientCallName: 'client.embeddings.models.list',
    fullyQualifiedName: 'embeddings.models.list',
    httpMethod: 'get',
    httpPath: '/v1/embeddings/models',
  },
  {
    clientCallName: 'client.embeddings.batches.create',
    fullyQualifiedName: 'embeddings.batches.create',
    httpMethod: 'post',
    httpPath: '/v1/embeddings/batches',
  },
  {
    clientCallName: 'client.embeddings.batches.retrieve',
    fullyQualifiedName: 'embeddings.batches.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/embeddings/batches/{job_id}',
  },
  {
    clientCallName: 'client.embeddings.batches.cancel',
    fullyQualifiedName: 'embeddings.batches.cancel',
    httpMethod: 'delete',
    httpPath: '/v1/embeddings/batches/{job_id}',
  },
  {
    clientCallName: 'client.embeddings.batches.listModels',
    fullyQualifiedName: 'embeddings.batches.listModels',
    httpMethod: 'get',
    httpPath: '/v1/embeddings/batches/models',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.create',
    fullyQualifiedName: 'embeddings.bandSchemas.create',
    httpMethod: 'post',
    httpPath: '/v1/embeddings/band-schemas',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.retrieve',
    fullyQualifiedName: 'embeddings.bandSchemas.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/embeddings/band-schemas/{domain_id}',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.update',
    fullyQualifiedName: 'embeddings.bandSchemas.update',
    httpMethod: 'put',
    httpPath: '/v1/embeddings/band-schemas/{domain_id}',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.list',
    fullyQualifiedName: 'embeddings.bandSchemas.list',
    httpMethod: 'get',
    httpPath: '/v1/embeddings/band-schemas',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.delete',
    fullyQualifiedName: 'embeddings.bandSchemas.delete',
    httpMethod: 'delete',
    httpPath: '/v1/embeddings/band-schemas/{domain_id}',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.catalog.retrieve',
    fullyQualifiedName: 'embeddings.bandSchemas.catalog.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/embeddings/band-schemas/{domain_id}/catalog',
  },
  {
    clientCallName: 'client.embeddings.bandSchemas.catalog.refresh',
    fullyQualifiedName: 'embeddings.bandSchemas.catalog.refresh',
    httpMethod: 'post',
    httpPath: '/v1/embeddings/band-schemas/{domain_id}/catalog/refresh',
  },
];

function allowedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  if (!options) {
    return undefined;
  }

  let allowedMethods: SdkMethod[];

  if (options.codeAllowHttpGets || options.codeAllowedMethods) {
    // Start with nothing allowed and then add into it from options
    let allowedMethodsSet = new Set<SdkMethod>();

    if (options.codeAllowHttpGets) {
      // Add all methods that map to an HTTP GET
      sdkMethods
        .filter((method) => method.httpMethod === 'get')
        .forEach((method) => allowedMethodsSet.add(method));
    }

    if (options.codeAllowedMethods) {
      // Add all methods that match any of the allowed regexps
      const allowedRegexps = options.codeAllowedMethods.map((pattern) => {
        try {
          return new RegExp(pattern);
        } catch (e) {
          throw new Error(
            `Invalid regex pattern for allowed method: "${pattern}": ${e instanceof Error ? e.message : e}`,
          );
        }
      });

      sdkMethods
        .filter((method) => allowedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)))
        .forEach((method) => allowedMethodsSet.add(method));
    }

    allowedMethods = Array.from(allowedMethodsSet);
  } else {
    // Start with everything allowed
    allowedMethods = [...sdkMethods];
  }

  if (options.codeBlockedMethods) {
    // Filter down based on blocked regexps
    const blockedRegexps = options.codeBlockedMethods.map((pattern) => {
      try {
        return new RegExp(pattern);
      } catch (e) {
        throw new Error(
          `Invalid regex pattern for blocked method: "${pattern}": ${e instanceof Error ? e.message : e}`,
        );
      }
    });

    allowedMethods = allowedMethods.filter(
      (method) => !blockedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)),
    );
  }

  return allowedMethods;
}

export function blockedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  const allowedMethods = allowedMethodsForCodeTool(options);
  if (!allowedMethods) {
    return undefined;
  }

  const allowedSet = new Set(allowedMethods.map((method) => method.fullyQualifiedName));

  // Return any methods that are not explicitly allowed
  return sdkMethods.filter((method) => !allowedSet.has(method.fullyQualifiedName));
}
