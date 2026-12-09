<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClassificationScopes — operations

Accessor: `client.classificationScopes` · Source: `src/resources/classification-scopes.ts` · 3 operations · Request and error types: namespace `ClassificationScopes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getClassificationScope

- **Signature**: `getClassificationScope(request: ClassificationScopes.GetClassificationScopeRequest, options?: RequestOptions): ApiPromise<GetClassificationScopeResponse, ClassificationScopes.GetClassificationScopeError>`
- **Wire**: `GET /classification-scopes/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetClassificationScopeResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ClassificationScopes.GetClassificationScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClassificationScopes.GetClassificationScopeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetClassificationScopeResponse` | `getClassificationScopeResponseSchema` | `src/models/get-classification-scope-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listClassificationScopes

- **Signature**: `listClassificationScopes(request?: ClassificationScopes.ListClassificationScopesRequest, options?: RequestOptions): ApiPromise<ListClassificationScopesResponse, ClassificationScopes.ListClassificationScopesError>`
- **Wire**: `GET /classification-scopes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListClassificationScopesResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ClassificationScopes.ListClassificationScopesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClassificationScopes.ListClassificationScopesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListClassificationScopesResponse` | `listClassificationScopesResponseSchema` | `src/models/list-classification-scopes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateClassificationScope

- **Signature**: `updateClassificationScope(request: ClassificationScopes.UpdateClassificationScopeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ClassificationScopes.UpdateClassificationScopeError>`
- **Wire**: `PATCH /classification-scopes/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ClassificationScopes.UpdateClassificationScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClassificationScopes.UpdateClassificationScopeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ClassificationScopesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClassificationScopesRequest` | `classificationScopesRequestSchema` | `src/models/classification-scopes-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

