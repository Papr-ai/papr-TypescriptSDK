# Shared

Types:

- <code><a href="./src/resources/shared.ts">ACLConfig</a></code>
- <code><a href="./src/resources/shared.ts">AddMemoryItem</a></code>
- <code><a href="./src/resources/shared.ts">EdgeConstraintInput</a></code>
- <code><a href="./src/resources/shared.ts">GraphPolicyBlock</a></code>
- <code><a href="./src/resources/shared.ts">MemoryObject</a></code>
- <code><a href="./src/resources/shared.ts">MemoryAddPolicy</a></code>
- <code><a href="./src/resources/shared.ts">MemoryPolicy</a></code>
- <code><a href="./src/resources/shared.ts">NodeConstraintInput</a></code>
- <code><a href="./src/resources/shared.ts">NodeSpec</a></code>
- <code><a href="./src/resources/shared.ts">PropertyValue</a></code>
- <code><a href="./src/resources/shared.ts">RelationshipSpec</a></code>
- <code><a href="./src/resources/shared.ts">SearchConfigInput</a></code>
- <code><a href="./src/resources/shared.ts">TransformEmbeddingPolicy</a></code>

# User

Types:

- <code><a href="./src/resources/user.ts">UserResponse</a></code>
- <code><a href="./src/resources/user.ts">UserType</a></code>
- <code><a href="./src/resources/user.ts">UserListResponse</a></code>
- <code><a href="./src/resources/user.ts">UserDeleteResponse</a></code>
- <code><a href="./src/resources/user.ts">UserCreateBatchResponse</a></code>

Methods:

- <code title="post /v1/user">client.user.<a href="./src/resources/user.ts">create</a>({ ...params }) -> UserResponse</code>
- <code title="put /v1/user/{user_id}">client.user.<a href="./src/resources/user.ts">update</a>(userID, { ...params }) -> UserResponse</code>
- <code title="get /v1/user">client.user.<a href="./src/resources/user.ts">list</a>({ ...params }) -> UserListResponse</code>
- <code title="delete /v1/user/{user_id}">client.user.<a href="./src/resources/user.ts">delete</a>(userID, { ...params }) -> UserDeleteResponse</code>
- <code title="post /v1/user/batch">client.user.<a href="./src/resources/user.ts">createBatch</a>({ ...params }) -> UserCreateBatchResponse</code>
- <code title="get /v1/user/{user_id}">client.user.<a href="./src/resources/user.ts">get</a>(userID) -> UserResponse</code>

# Memory

Types:

- <code><a href="./src/resources/memory.ts">AddMemory</a></code>
- <code><a href="./src/resources/memory.ts">AddMemoryResponse</a></code>
- <code><a href="./src/resources/memory.ts">AutoGraphGeneration</a></code>
- <code><a href="./src/resources/memory.ts">BatchMemoryError</a></code>
- <code><a href="./src/resources/memory.ts">BatchMemoryResponse</a></code>
- <code><a href="./src/resources/memory.ts">ContextItem</a></code>
- <code><a href="./src/resources/memory.ts">GraphGeneration</a></code>
- <code><a href="./src/resources/memory.ts">HTTPValidationError</a></code>
- <code><a href="./src/resources/memory.ts">ManualGraphGeneration</a></code>
- <code><a href="./src/resources/memory.ts">MemoryMetadata</a></code>
- <code><a href="./src/resources/memory.ts">MemoryType</a></code>
- <code><a href="./src/resources/memory.ts">RelationshipItem</a></code>
- <code><a href="./src/resources/memory.ts">SearchResponse</a></code>
- <code><a href="./src/resources/memory.ts">SearchResult</a></code>
- <code><a href="./src/resources/memory.ts">MemoryUpdateResponse</a></code>
- <code><a href="./src/resources/memory.ts">MemoryDeleteResponse</a></code>
- <code><a href="./src/resources/memory.ts">MemoryRetrieveBatchStatusResponse</a></code>
- <code><a href="./src/resources/memory.ts">MemoryRetrieveStatusResponse</a></code>

Methods:

- <code title="put /v1/memory/{memory_id}">client.memory.<a href="./src/resources/memory.ts">update</a>(memoryID, { ...params }) -> MemoryUpdateResponse</code>
- <code title="delete /v1/memory/{memory_id}">client.memory.<a href="./src/resources/memory.ts">delete</a>(memoryID, { ...params }) -> MemoryDeleteResponse</code>
- <code title="post /v1/memory">client.memory.<a href="./src/resources/memory.ts">add</a>({ ...params }) -> AddMemoryResponse</code>
- <code title="post /v1/memory/batch">client.memory.<a href="./src/resources/memory.ts">addBatch</a>({ ...params }) -> BatchMemoryResponse</code>
- <code title="delete /v1/memory/all">client.memory.<a href="./src/resources/memory.ts">deleteAll</a>({ ...params }) -> BatchMemoryResponse</code>
- <code title="get /v1/memory/{memory_id}">client.memory.<a href="./src/resources/memory.ts">get</a>(memoryID, { ...params }) -> SearchResponse</code>
- <code title="get /v1/memory/batch/status/{batch_id}">client.memory.<a href="./src/resources/memory.ts">retrieveBatchStatus</a>(batchID) -> MemoryRetrieveBatchStatusResponse</code>
- <code title="get /v1/memory/status/{memory_id}">client.memory.<a href="./src/resources/memory.ts">retrieveStatus</a>(memoryID) -> MemoryRetrieveStatusResponse</code>
- <code title="post /v1/memory/search">client.memory.<a href="./src/resources/memory.ts">search</a>({ ...params }) -> SearchResponse</code>

# Feedback

Types:

- <code><a href="./src/resources/feedback.ts">BatchRequest</a></code>
- <code><a href="./src/resources/feedback.ts">BatchResponse</a></code>
- <code><a href="./src/resources/feedback.ts">FeedbackRequest</a></code>
- <code><a href="./src/resources/feedback.ts">FeedbackResponse</a></code>
- <code><a href="./src/resources/feedback.ts">ParsePointer</a></code>

Methods:

- <code title="get /v1/feedback/{feedback_id}">client.feedback.<a href="./src/resources/feedback.ts">getByID</a>(feedbackID) -> FeedbackResponse</code>
- <code title="post /v1/feedback">client.feedback.<a href="./src/resources/feedback.ts">submit</a>({ ...params }) -> FeedbackResponse</code>
- <code title="post /v1/feedback/batch">client.feedback.<a href="./src/resources/feedback.ts">submitBatch</a>({ ...params }) -> BatchResponse</code>

# Document

Types:

- <code><a href="./src/resources/document.ts">DocumentCancelProcessingResponse</a></code>
- <code><a href="./src/resources/document.ts">DocumentGetStatusResponse</a></code>
- <code><a href="./src/resources/document.ts">DocumentUploadResponse</a></code>

Methods:

- <code title="delete /v1/document/{upload_id}">client.document.<a href="./src/resources/document.ts">cancelProcessing</a>(uploadID) -> DocumentCancelProcessingResponse</code>
- <code title="get /v1/document/status/{upload_id}">client.document.<a href="./src/resources/document.ts">getStatus</a>(uploadID, { ...params }) -> DocumentGetStatusResponse</code>
- <code title="post /v1/document">client.document.<a href="./src/resources/document.ts">upload</a>({ ...params }) -> DocumentUploadResponse</code>

# Schemas

Types:

- <code><a href="./src/resources/schemas.ts">PropertyDefinition</a></code>
- <code><a href="./src/resources/schemas.ts">SearchConfigOutput</a></code>
- <code><a href="./src/resources/schemas.ts">UserGraphSchemaOutput</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaCreateResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaRetrieveResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaUpdateResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaListResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaDeleteResponse</a></code>

Methods:

- <code title="post /v1/schemas">client.schemas.<a href="./src/resources/schemas.ts">create</a>({ ...params }) -> SchemaCreateResponse</code>
- <code title="get /v1/schemas/{schema_id}">client.schemas.<a href="./src/resources/schemas.ts">retrieve</a>(schemaID) -> SchemaRetrieveResponse</code>
- <code title="put /v1/schemas/{schema_id}">client.schemas.<a href="./src/resources/schemas.ts">update</a>(schemaID, { ...params }) -> SchemaUpdateResponse</code>
- <code title="get /v1/schemas">client.schemas.<a href="./src/resources/schemas.ts">list</a>({ ...params }) -> SchemaListResponse</code>
- <code title="delete /v1/schemas/{schema_id}">client.schemas.<a href="./src/resources/schemas.ts">delete</a>(schemaID) -> SchemaDeleteResponse</code>

# Graphql

Types:

- <code><a href="./src/resources/graphql.ts">GraphqlPlaygroundResponse</a></code>
- <code><a href="./src/resources/graphql.ts">GraphqlQueryResponse</a></code>

Methods:

- <code title="get /v1/graphql">client.graphql.<a href="./src/resources/graphql.ts">playground</a>() -> GraphqlPlaygroundResponse</code>
- <code title="post /v1/graphql">client.graphql.<a href="./src/resources/graphql.ts">query</a>() -> GraphqlQueryResponse</code>

# Messages

Types:

- <code><a href="./src/resources/messages/messages.ts">MessageStoreResponse</a></code>

Methods:

- <code title="post /v1/messages">client.messages.<a href="./src/resources/messages/messages.ts">store</a>({ ...params }) -> MessageStoreResponse</code>

## Sessions

Types:

- <code><a href="./src/resources/messages/sessions.ts">ConversationSummaryResponse</a></code>
- <code><a href="./src/resources/messages/sessions.ts">SessionUpdateResponse</a></code>
- <code><a href="./src/resources/messages/sessions.ts">SessionCompressResponse</a></code>
- <code><a href="./src/resources/messages/sessions.ts">SessionProcessResponse</a></code>
- <code><a href="./src/resources/messages/sessions.ts">SessionRetrieveHistoryResponse</a></code>
- <code><a href="./src/resources/messages/sessions.ts">SessionRetrieveStatusResponse</a></code>

Methods:

- <code title="patch /v1/messages/sessions/{session_id}">client.messages.sessions.<a href="./src/resources/messages/sessions.ts">update</a>(sessionID, { ...params }) -> SessionUpdateResponse</code>
- <code title="get /v1/messages/sessions/{session_id}/compress">client.messages.sessions.<a href="./src/resources/messages/sessions.ts">compress</a>(sessionID) -> SessionCompressResponse</code>
- <code title="post /v1/messages/sessions/{session_id}/process">client.messages.sessions.<a href="./src/resources/messages/sessions.ts">process</a>(sessionID) -> SessionProcessResponse</code>
- <code title="get /v1/messages/sessions/{session_id}">client.messages.sessions.<a href="./src/resources/messages/sessions.ts">retrieveHistory</a>(sessionID, { ...params }) -> SessionRetrieveHistoryResponse</code>
- <code title="get /v1/messages/sessions/{session_id}/status">client.messages.sessions.<a href="./src/resources/messages/sessions.ts">retrieveStatus</a>(sessionID) -> SessionRetrieveStatusResponse</code>

# Omo

Types:

- <code><a href="./src/resources/omo.ts">OmoExportMemoriesResponse</a></code>
- <code><a href="./src/resources/omo.ts">OmoExportMemoriesAsJsonResponse</a></code>
- <code><a href="./src/resources/omo.ts">OmoImportMemoriesResponse</a></code>

Methods:

- <code title="post /v1/omo/export">client.omo.<a href="./src/resources/omo.ts">exportMemories</a>({ ...params }) -> OmoExportMemoriesResponse</code>
- <code title="get /v1/omo/export.json">client.omo.<a href="./src/resources/omo.ts">exportMemoriesAsJson</a>({ ...params }) -> OmoExportMemoriesAsJsonResponse</code>
- <code title="post /v1/omo/import">client.omo.<a href="./src/resources/omo.ts">importMemories</a>({ ...params }) -> OmoImportMemoriesResponse</code>

# Sync

Types:

- <code><a href="./src/resources/sync.ts">SyncGetDeltaResponse</a></code>
- <code><a href="./src/resources/sync.ts">SyncGetTiersResponse</a></code>

Methods:

- <code title="get /v1/sync/delta">client.sync.<a href="./src/resources/sync.ts">getDelta</a>({ ...params }) -> SyncGetDeltaResponse</code>
- <code title="post /v1/sync/tiers">client.sync.<a href="./src/resources/sync.ts">getTiers</a>({ ...params }) -> SyncGetTiersResponse</code>

# Namespace

Types:

- <code><a href="./src/resources/namespace/namespace.ts">InstanceConfigItem</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceItem</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">Neo4jInstanceConfigItem</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceCreateResponse</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceRetrieveResponse</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceUpdateResponse</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceListResponse</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceDeleteResponse</a></code>
- <code><a href="./src/resources/namespace/namespace.ts">NamespaceCreateAPIKeyResponse</a></code>

Methods:

- <code title="post /v1/namespace">client.namespace.<a href="./src/resources/namespace/namespace.ts">create</a>({ ...params }) -> NamespaceCreateResponse</code>
- <code title="get /v1/namespace/{namespace_id}">client.namespace.<a href="./src/resources/namespace/namespace.ts">retrieve</a>(namespaceID) -> NamespaceRetrieveResponse</code>
- <code title="put /v1/namespace/{namespace_id}">client.namespace.<a href="./src/resources/namespace/namespace.ts">update</a>(namespaceID, { ...params }) -> NamespaceUpdateResponse</code>
- <code title="get /v1/namespace">client.namespace.<a href="./src/resources/namespace/namespace.ts">list</a>({ ...params }) -> NamespaceListResponse</code>
- <code title="delete /v1/namespace/{namespace_id}">client.namespace.<a href="./src/resources/namespace/namespace.ts">delete</a>(namespaceID, { ...params }) -> NamespaceDeleteResponse</code>
- <code title="post /v1/namespace/{namespace_id}/api-keys">client.namespace.<a href="./src/resources/namespace/namespace.ts">createAPIKey</a>(namespaceID, { ...params }) -> NamespaceCreateAPIKeyResponse</code>

## Instance

Types:

- <code><a href="./src/resources/namespace/instance.ts">InstanceRetrieveResponse</a></code>
- <code><a href="./src/resources/namespace/instance.ts">InstanceUpdateResponse</a></code>
- <code><a href="./src/resources/namespace/instance.ts">InstanceDeleteResponse</a></code>

Methods:

- <code title="get /v1/namespace/{namespace_id}/instance">client.namespace.instance.<a href="./src/resources/namespace/instance.ts">retrieve</a>(namespaceID) -> InstanceRetrieveResponse</code>
- <code title="put /v1/namespace/{namespace_id}/instance">client.namespace.instance.<a href="./src/resources/namespace/instance.ts">update</a>(namespaceID, { ...params }) -> InstanceUpdateResponse</code>
- <code title="delete /v1/namespace/{namespace_id}/instance">client.namespace.instance.<a href="./src/resources/namespace/instance.ts">delete</a>(namespaceID) -> InstanceDeleteResponse</code>

# Organization

## Instance

Types:

- <code><a href="./src/resources/organization/instance.ts">InstanceRetrieveResponse</a></code>
- <code><a href="./src/resources/organization/instance.ts">InstanceUpdateResponse</a></code>
- <code><a href="./src/resources/organization/instance.ts">InstanceDeleteResponse</a></code>

Methods:

- <code title="get /v1/organization/instance">client.organization.instance.<a href="./src/resources/organization/instance.ts">retrieve</a>() -> InstanceRetrieveResponse</code>
- <code title="put /v1/organization/instance">client.organization.instance.<a href="./src/resources/organization/instance.ts">update</a>({ ...params }) -> InstanceUpdateResponse</code>
- <code title="delete /v1/organization/instance">client.organization.instance.<a href="./src/resources/organization/instance.ts">delete</a>() -> InstanceDeleteResponse</code>

# AI

Types:

- <code><a href="./src/resources/ai/ai.ts">AIGetUsageResponse</a></code>

Methods:

- <code title="get /v1/ai/usage">client.ai.<a href="./src/resources/ai/ai.ts">getUsage</a>() -> AIGetUsageResponse</code>

## OpenAI

Types:

- <code><a href="./src/resources/ai/openai/openai.ts">OpenAICreateResponseResponse</a></code>

Methods:

- <code title="post /v1/ai/openai/responses">client.ai.openai.<a href="./src/resources/ai/openai/openai.ts">createResponse</a>() -> OpenAICreateResponseResponse</code>

### Chat

Types:

- <code><a href="./src/resources/ai/openai/chat.ts">ChatCreateCompletionResponse</a></code>

Methods:

- <code title="post /v1/ai/openai/chat/completions">client.ai.openai.chat.<a href="./src/resources/ai/openai/chat.ts">createCompletion</a>() -> ChatCreateCompletionResponse</code>

## Anthropic

Types:

- <code><a href="./src/resources/ai/anthropic.ts">AnthropicSendMessageResponse</a></code>

Methods:

- <code title="post /v1/ai/anthropic/messages">client.ai.anthropic.<a href="./src/resources/ai/anthropic.ts">sendMessage</a>() -> AnthropicSendMessageResponse</code>

## Google

### Models

Types:

- <code><a href="./src/resources/ai/google/models.ts">ModelGenerateContentResponse</a></code>
- <code><a href="./src/resources/ai/google/models.ts">ModelStreamGenerateContentResponse</a></code>

Methods:

- <code title="post /v1/ai/google/models/{model_id}:generateContent">client.ai.google.models.<a href="./src/resources/ai/google/models.ts">generateContent</a>(modelID) -> ModelGenerateContentResponse</code>
- <code title="post /v1/ai/google/models/{model_id}:streamGenerateContent">client.ai.google.models.<a href="./src/resources/ai/google/models.ts">streamGenerateContent</a>(modelID) -> ModelStreamGenerateContentResponse</code>

# Telemetry

Types:

- <code><a href="./src/resources/telemetry.ts">TelemetryTrackEventResponse</a></code>

Methods:

- <code title="post /v1/telemetry/events">client.telemetry.<a href="./src/resources/telemetry.ts">trackEvent</a>({ ...params }) -> TelemetryTrackEventResponse</code>

# Login

Types:

- <code><a href="./src/resources/login.ts">LoginInitiateResponse</a></code>

Methods:

- <code title="get /login">client.login.<a href="./src/resources/login.ts">initiate</a>() -> LoginInitiateResponse</code>

# Callback

Types:

- <code><a href="./src/resources/callback.ts">CallbackProcessResponse</a></code>

Methods:

- <code title="get /callback">client.callback.<a href="./src/resources/callback.ts">process</a>() -> CallbackProcessResponse</code>

# Token

Types:

- <code><a href="./src/resources/token.ts">TokenCreateResponse</a></code>

Methods:

- <code title="post /token">client.token.<a href="./src/resources/token.ts">create</a>() -> TokenCreateResponse</code>

# Me

Types:

- <code><a href="./src/resources/me.ts">MeRetrieveResponse</a></code>

Methods:

- <code title="get /me">client.me.<a href="./src/resources/me.ts">retrieve</a>() -> MeRetrieveResponse</code>

# Logout

Types:

- <code><a href="./src/resources/logout.ts">LogoutPerformResponse</a></code>

Methods:

- <code title="get /logout">client.logout.<a href="./src/resources/logout.ts">perform</a>() -> LogoutPerformResponse</code>

# Graph

Types:

- <code><a href="./src/resources/graph/graph.ts">DocumentInput</a></code>
- <code><a href="./src/resources/graph/graph.ts">GraphDomainRoutingConfig</a></code>
- <code><a href="./src/resources/graph/graph.ts">GraphRerankResponse</a></code>
- <code><a href="./src/resources/graph/graph.ts">GraphTransformResponse</a></code>

Methods:

- <code title="post /v1/graph/rerank">client.graph.<a href="./src/resources/graph/graph.ts">rerank</a>({ ...params }) -> GraphRerankResponse</code>
- <code title="post /v1/graph/transform">client.graph.<a href="./src/resources/graph/graph.ts">transform</a>({ ...params }) -> GraphTransformResponse</code>

## Domains

Types:

- <code><a href="./src/resources/graph/domains.ts">CatalogBufferEntry</a></code>
- <code><a href="./src/resources/graph/domains.ts">CatalogEntityCluster</a></code>
- <code><a href="./src/resources/graph/domains.ts">CatalogRelationshipPattern</a></code>
- <code><a href="./src/resources/graph/domains.ts">SignalField</a></code>
- <code><a href="./src/resources/graph/domains.ts">DomainCreateResponse</a></code>
- <code><a href="./src/resources/graph/domains.ts">DomainRetrieveResponse</a></code>
- <code><a href="./src/resources/graph/domains.ts">DomainUpdateResponse</a></code>
- <code><a href="./src/resources/graph/domains.ts">DomainListResponse</a></code>
- <code><a href="./src/resources/graph/domains.ts">DomainDeleteResponse</a></code>

Methods:

- <code title="post /v1/graph/domains">client.graph.domains.<a href="./src/resources/graph/domains.ts">create</a>({ ...params }) -> DomainCreateResponse</code>
- <code title="get /v1/graph/domains/{domain_id}">client.graph.domains.<a href="./src/resources/graph/domains.ts">retrieve</a>(domainID) -> DomainRetrieveResponse</code>
- <code title="put /v1/graph/domains/{domain_id}">client.graph.domains.<a href="./src/resources/graph/domains.ts">update</a>(domainID, { ...params }) -> DomainUpdateResponse</code>
- <code title="get /v1/graph/domains">client.graph.domains.<a href="./src/resources/graph/domains.ts">list</a>() -> DomainListResponse</code>
- <code title="delete /v1/graph/domains/{domain_id}">client.graph.domains.<a href="./src/resources/graph/domains.ts">delete</a>(domainID) -> DomainDeleteResponse</code>

# Embeddings

Types:

- <code><a href="./src/resources/embeddings/embeddings.ts">EmbeddingData</a></code>
- <code><a href="./src/resources/embeddings/embeddings.ts">EmbeddingRequest</a></code>
- <code><a href="./src/resources/embeddings/embeddings.ts">EmbeddingResponse</a></code>
- <code><a href="./src/resources/embeddings/embeddings.ts">EmbeddingUsage</a></code>
- <code><a href="./src/resources/embeddings/embeddings.ts">ReasoningOptions</a></code>

Methods:

- <code title="post /v1/embeddings">client.embeddings.<a href="./src/resources/embeddings/embeddings.ts">create</a>({ ...params }) -> EmbeddingResponse</code>

## Models

Types:

- <code><a href="./src/resources/embeddings/models.ts">EmbeddingModelInfo</a></code>
- <code><a href="./src/resources/embeddings/models.ts">EmbeddingModelList</a></code>

Methods:

- <code title="get /v1/embeddings/models">client.embeddings.models.<a href="./src/resources/embeddings/models.ts">list</a>() -> EmbeddingModelList</code>

## Batches

Types:

- <code><a href="./src/resources/embeddings/batches.ts">BatchEmbeddingRequest</a></code>
- <code><a href="./src/resources/embeddings/batches.ts">BatchCreateResponse</a></code>
- <code><a href="./src/resources/embeddings/batches.ts">BatchRetrieveResponse</a></code>
- <code><a href="./src/resources/embeddings/batches.ts">BatchCancelResponse</a></code>
- <code><a href="./src/resources/embeddings/batches.ts">BatchListModelsResponse</a></code>

Methods:

- <code title="post /v1/embeddings/batches">client.embeddings.batches.<a href="./src/resources/embeddings/batches.ts">create</a>({ ...params }) -> BatchCreateResponse</code>
- <code title="get /v1/embeddings/batches/{job_id}">client.embeddings.batches.<a href="./src/resources/embeddings/batches.ts">retrieve</a>(jobID) -> BatchRetrieveResponse</code>
- <code title="delete /v1/embeddings/batches/{job_id}">client.embeddings.batches.<a href="./src/resources/embeddings/batches.ts">cancel</a>(jobID) -> BatchCancelResponse</code>
- <code title="get /v1/embeddings/batches/models">client.embeddings.batches.<a href="./src/resources/embeddings/batches.ts">listModels</a>() -> BatchListModelsResponse</code>

## BandSchemas

Types:

- <code><a href="./src/resources/embeddings/band-schemas/band-schemas.ts">BandSchemaCreateResponse</a></code>
- <code><a href="./src/resources/embeddings/band-schemas/band-schemas.ts">BandSchemaRetrieveResponse</a></code>
- <code><a href="./src/resources/embeddings/band-schemas/band-schemas.ts">BandSchemaUpdateResponse</a></code>
- <code><a href="./src/resources/embeddings/band-schemas/band-schemas.ts">BandSchemaListResponse</a></code>
- <code><a href="./src/resources/embeddings/band-schemas/band-schemas.ts">BandSchemaDeleteResponse</a></code>

Methods:

- <code title="post /v1/embeddings/band-schemas">client.embeddings.bandSchemas.<a href="./src/resources/embeddings/band-schemas/band-schemas.ts">create</a>({ ...params }) -> BandSchemaCreateResponse</code>
- <code title="get /v1/embeddings/band-schemas/{domain_id}">client.embeddings.bandSchemas.<a href="./src/resources/embeddings/band-schemas/band-schemas.ts">retrieve</a>(domainID) -> BandSchemaRetrieveResponse</code>
- <code title="put /v1/embeddings/band-schemas/{domain_id}">client.embeddings.bandSchemas.<a href="./src/resources/embeddings/band-schemas/band-schemas.ts">update</a>(domainID, { ...params }) -> BandSchemaUpdateResponse</code>
- <code title="get /v1/embeddings/band-schemas">client.embeddings.bandSchemas.<a href="./src/resources/embeddings/band-schemas/band-schemas.ts">list</a>() -> BandSchemaListResponse</code>
- <code title="delete /v1/embeddings/band-schemas/{domain_id}">client.embeddings.bandSchemas.<a href="./src/resources/embeddings/band-schemas/band-schemas.ts">delete</a>(domainID) -> BandSchemaDeleteResponse</code>

### Catalog

Types:

- <code><a href="./src/resources/embeddings/band-schemas/catalog.ts">CatalogRetrieveResponse</a></code>
- <code><a href="./src/resources/embeddings/band-schemas/catalog.ts">CatalogRefreshResponse</a></code>

Methods:

- <code title="get /v1/embeddings/band-schemas/{domain_id}/catalog">client.embeddings.bandSchemas.catalog.<a href="./src/resources/embeddings/band-schemas/catalog.ts">retrieve</a>(domainID) -> CatalogRetrieveResponse</code>
- <code title="post /v1/embeddings/band-schemas/{domain_id}/catalog/refresh">client.embeddings.bandSchemas.catalog.<a href="./src/resources/embeddings/band-schemas/catalog.ts">refresh</a>(domainID) -> CatalogRefreshResponse</code>
