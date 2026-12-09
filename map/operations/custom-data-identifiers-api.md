<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomDataIdentifiersApi — operations

Accessor: `client.customDataIdentifiersApi` · Source: `src/resources/custom-data-identifiers-api.ts` · 6 operations · Request and error types: namespace `CustomDataIdentifiersApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetCustomDataIdentifiers

- **Signature**: `batchGetCustomDataIdentifiers(request?: CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersRequest, options?: RequestOptions): ApiPromise<BatchGetCustomDataIdentifiersResponse, CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError>`
- **Wire**: `POST /custom-data-identifiers/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetCustomDataIdentifiersResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDataIdentifiersGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataIdentifiersGetRequest` | `customDataIdentifiersGetRequestSchema` | `src/models/custom-data-identifiers-get-request.ts` |
| `BatchGetCustomDataIdentifiersResponse` | `batchGetCustomDataIdentifiersResponseSchema` | `src/models/batch-get-custom-data-identifiers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createCustomDataIdentifier

- **Signature**: `createCustomDataIdentifier(request?: CustomDataIdentifiersApi.CreateCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise<CreateCustomDataIdentifierResponse, CustomDataIdentifiersApi.CreateCustomDataIdentifierError>`
- **Wire**: `POST /custom-data-identifiers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomDataIdentifierResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `CustomDataIdentifiersApi.CreateCustomDataIdentifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataIdentifiersApi.CreateCustomDataIdentifierRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDataIdentifiersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataIdentifiersRequest` | `customDataIdentifiersRequestSchema` | `src/models/custom-data-identifiers-request.ts` |
| `CreateCustomDataIdentifierResponse` | `createCustomDataIdentifierResponseSchema` | `src/models/create-custom-data-identifier-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCustomDataIdentifier

- **Signature**: `deleteCustomDataIdentifier(request: CustomDataIdentifiersApi.DeleteCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataIdentifiersApi.DeleteCustomDataIdentifierError>`
- **Wire**: `DELETE /custom-data-identifiers/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `CustomDataIdentifiersApi.DeleteCustomDataIdentifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataIdentifiersApi.DeleteCustomDataIdentifierRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCustomDataIdentifier

- **Signature**: `getCustomDataIdentifier(request: CustomDataIdentifiersApi.GetCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise<GetCustomDataIdentifierResponse, CustomDataIdentifiersApi.GetCustomDataIdentifierError>`
- **Wire**: `GET /custom-data-identifiers/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomDataIdentifierResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `CustomDataIdentifiersApi.GetCustomDataIdentifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataIdentifiersApi.GetCustomDataIdentifierRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomDataIdentifierResponse` | `getCustomDataIdentifierResponseSchema` | `src/models/get-custom-data-identifier-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCustomDataIdentifiers

- **Signature**: `listCustomDataIdentifiers(request?: CustomDataIdentifiersApi.ListCustomDataIdentifiersRequest, options?: RequestOptions): ApiPromise<ListCustomDataIdentifiersResponse, CustomDataIdentifiersApi.ListCustomDataIdentifiersError>`
- **Wire**: `POST /custom-data-identifiers/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCustomDataIdentifiersResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `CustomDataIdentifiersApi.ListCustomDataIdentifiersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataIdentifiersApi.ListCustomDataIdentifiersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDataIdentifiersListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataIdentifiersListRequest` | `customDataIdentifiersListRequestSchema` | `src/models/custom-data-identifiers-list-request.ts` |
| `ListCustomDataIdentifiersResponse` | `listCustomDataIdentifiersResponseSchema` | `src/models/list-custom-data-identifiers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### testCustomDataIdentifier

- **Signature**: `testCustomDataIdentifier(request?: CustomDataIdentifiersApi.TestCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise<TestCustomDataIdentifierResponse, CustomDataIdentifiersApi.TestCustomDataIdentifierError>`
- **Wire**: `POST /custom-data-identifiers/test`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestCustomDataIdentifierResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `CustomDataIdentifiersApi.TestCustomDataIdentifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataIdentifiersApi.TestCustomDataIdentifierRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDataIdentifiersTestRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDataIdentifiersTestRequest` | `customDataIdentifiersTestRequestSchema` | `src/models/custom-data-identifiers-test-request.ts` |
| `TestCustomDataIdentifierResponse` | `testCustomDataIdentifierResponseSchema` | `src/models/test-custom-data-identifier-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

