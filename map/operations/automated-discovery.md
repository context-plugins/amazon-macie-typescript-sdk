<!-- Generated file — do not edit; regenerated with the SDK. -->

# AutomatedDiscovery — operations

Accessor: `client.automatedDiscovery` · Source: `src/resources/automated-discovery.ts` · 4 operations · Request and error types: namespace `AutomatedDiscovery`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchUpdateAutomatedDiscoveryAccounts

- **Signature**: `batchUpdateAutomatedDiscoveryAccounts(request?: AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsRequest, options?: RequestOptions): ApiPromise<BatchUpdateAutomatedDiscoveryAccountsResponse, AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError>`
- **Wire**: `PATCH /automated-discovery/accounts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateAutomatedDiscoveryAccountsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AutomatedDiscoveryAccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedDiscoveryAccountsRequest` | `automatedDiscoveryAccountsRequestSchema` | `src/models/automated-discovery-accounts-request.ts` |
| `BatchUpdateAutomatedDiscoveryAccountsResponse` | `batchUpdateAutomatedDiscoveryAccountsResponseSchema` | `src/models/batch-update-automated-discovery-accounts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAutomatedDiscoveryConfiguration

- **Signature**: `getAutomatedDiscoveryConfiguration(options?: RequestOptions): ApiPromise<GetAutomatedDiscoveryConfigurationResponse, AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError>`
- **Wire**: `GET /automated-discovery/configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedDiscoveryConfigurationResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedDiscoveryConfigurationResponse` | `getAutomatedDiscoveryConfigurationResponseSchema` | `src/models/get-automated-discovery-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAutomatedDiscoveryAccounts

- **Signature**: `listAutomatedDiscoveryAccounts(request?: AutomatedDiscovery.ListAutomatedDiscoveryAccountsRequest, options?: RequestOptions): ApiPromise<ListAutomatedDiscoveryAccountsResponse, AutomatedDiscovery.ListAutomatedDiscoveryAccountsError>`
- **Wire**: `GET /automated-discovery/accounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAutomatedDiscoveryAccountsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `AutomatedDiscovery.ListAutomatedDiscoveryAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedDiscovery.ListAutomatedDiscoveryAccountsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountIds` | `query` | `string[]` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAutomatedDiscoveryAccountsResponse` | `listAutomatedDiscoveryAccountsResponseSchema` | `src/models/list-automated-discovery-accounts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAutomatedDiscoveryConfiguration

- **Signature**: `updateAutomatedDiscoveryConfiguration(request?: AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError>`
- **Wire**: `PUT /automated-discovery/configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AutomatedDiscoveryConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedDiscoveryConfigurationRequest` | `automatedDiscoveryConfigurationRequestSchema` | `src/models/automated-discovery-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

