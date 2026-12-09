<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClassificationExportConfigurationApi — operations

Accessor: `client.classificationExportConfigurationApi` · Source: `src/resources/classification-export-configuration-api.ts` · 2 operations · Request and error types: namespace `ClassificationExportConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getClassificationExportConfiguration

- **Signature**: `getClassificationExportConfiguration(options?: RequestOptions): ApiPromise<GetClassificationExportConfigurationResponse, ClassificationExportConfigurationApi.GetClassificationExportConfigurationError>`
- **Wire**: `GET /classification-export-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetClassificationExportConfigurationResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ClassificationExportConfigurationApi.GetClassificationExportConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetClassificationExportConfigurationResponse` | `getClassificationExportConfigurationResponseSchema` | `src/models/get-classification-export-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putClassificationExportConfiguration

- **Signature**: `putClassificationExportConfiguration(request?: ClassificationExportConfigurationApi.PutClassificationExportConfigurationRequest, options?: RequestOptions): ApiPromise<PutClassificationExportConfigurationResponse, ClassificationExportConfigurationApi.PutClassificationExportConfigurationError>`
- **Wire**: `PUT /classification-export-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutClassificationExportConfigurationResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ClassificationExportConfigurationApi.PutClassificationExportConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClassificationExportConfigurationApi.PutClassificationExportConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClassificationExportConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClassificationExportConfigurationRequest` | `classificationExportConfigurationRequestSchema` | `src/models/classification-export-configuration-request.ts` |
| `PutClassificationExportConfigurationResponse` | `putClassificationExportConfigurationResponseSchema` | `src/models/put-classification-export-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

