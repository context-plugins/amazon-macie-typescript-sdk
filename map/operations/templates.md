<!-- Generated file — do not edit; regenerated with the SDK. -->

# Templates — operations

Accessor: `client.templates` · Source: `src/resources/templates.ts` · 3 operations · Request and error types: namespace `Templates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSensitivityInspectionTemplate

- **Signature**: `getSensitivityInspectionTemplate(request: Templates.GetSensitivityInspectionTemplateRequest, options?: RequestOptions): ApiPromise<GetSensitivityInspectionTemplateResponse, Templates.GetSensitivityInspectionTemplateError>`
- **Wire**: `GET /templates/sensitivity-inspections/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSensitivityInspectionTemplateResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Templates.GetSensitivityInspectionTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.GetSensitivityInspectionTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSensitivityInspectionTemplateResponse` | `getSensitivityInspectionTemplateResponseSchema` | `src/models/get-sensitivity-inspection-template-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSensitivityInspectionTemplates

- **Signature**: `listSensitivityInspectionTemplates(request?: Templates.ListSensitivityInspectionTemplatesRequest, options?: RequestOptions): ApiPromise<ListSensitivityInspectionTemplatesResponse, Templates.ListSensitivityInspectionTemplatesError>`
- **Wire**: `GET /templates/sensitivity-inspections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSensitivityInspectionTemplatesResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Templates.ListSensitivityInspectionTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.ListSensitivityInspectionTemplatesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSensitivityInspectionTemplatesResponse` | `listSensitivityInspectionTemplatesResponseSchema` | `src/models/list-sensitivity-inspection-templates-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSensitivityInspectionTemplate

- **Signature**: `updateSensitivityInspectionTemplate(request: Templates.UpdateSensitivityInspectionTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Templates.UpdateSensitivityInspectionTemplateError>`
- **Wire**: `PUT /templates/sensitivity-inspections/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Templates.UpdateSensitivityInspectionTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.UpdateSensitivityInspectionTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `TemplatesSensitivityInspectionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TemplatesSensitivityInspectionsRequest` | `templatesSensitivityInspectionsRequestSchema` | `src/models/templates-sensitivity-inspections-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

