<!-- Generated file — do not edit; regenerated with the SDK. -->

# Findings — operations

Accessor: `client.findings` · Source: `src/resources/findings.ts` · 6 operations · Request and error types: namespace `Findings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSampleFindings

- **Signature**: `createSampleFindings(request?: Findings.CreateSampleFindingsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Findings.CreateSampleFindingsError>`
- **Wire**: `POST /findings/sample`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Findings.CreateSampleFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.CreateSampleFindingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsSampleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsSampleRequest` | `findingsSampleRequestSchema` | `src/models/findings-sample-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFindingStatistics

- **Signature**: `getFindingStatistics(request?: Findings.GetFindingStatisticsRequest, options?: RequestOptions): ApiPromise<GetFindingStatisticsResponse, Findings.GetFindingStatisticsError>`
- **Wire**: `POST /findings/statistics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingStatisticsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Findings.GetFindingStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetFindingStatisticsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsStatisticsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsStatisticsRequest` | `findingsStatisticsRequestSchema` | `src/models/findings-statistics-request.ts` |
| `GetFindingStatisticsResponse` | `getFindingStatisticsResponseSchema` | `src/models/get-finding-statistics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFindings

- **Signature**: `getFindings(request?: Findings.GetFindingsRequest, options?: RequestOptions): ApiPromise<GetFindingsResponse, Findings.GetFindingsError>`
- **Wire**: `POST /findings/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Findings.GetFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetFindingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsDescribeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsDescribeRequest` | `findingsDescribeRequestSchema` | `src/models/findings-describe-request.ts` |
| `GetFindingsResponse` | `getFindingsResponseSchema` | `src/models/get-findings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSensitiveDataOccurrences

- **Signature**: `getSensitiveDataOccurrences(request: Findings.GetSensitiveDataOccurrencesRequest, options?: RequestOptions): ApiPromise<GetSensitiveDataOccurrencesResponse, Findings.GetSensitiveDataOccurrencesError>`
- **Wire**: `GET /findings/{findingId}/reveal`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSensitiveDataOccurrencesResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Findings.GetSensitiveDataOccurrencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetSensitiveDataOccurrencesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `findingId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSensitiveDataOccurrencesResponse` | `getSensitiveDataOccurrencesResponseSchema` | `src/models/get-sensitive-data-occurrences-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### getSensitiveDataOccurrencesAvailability

- **Signature**: `getSensitiveDataOccurrencesAvailability(request: Findings.GetSensitiveDataOccurrencesAvailabilityRequest, options?: RequestOptions): ApiPromise<GetSensitiveDataOccurrencesAvailabilityResponse, Findings.GetSensitiveDataOccurrencesAvailabilityError>`
- **Wire**: `GET /findings/{findingId}/reveal/availability`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSensitiveDataOccurrencesAvailabilityResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Findings.GetSensitiveDataOccurrencesAvailabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetSensitiveDataOccurrencesAvailabilityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `findingId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSensitiveDataOccurrencesAvailabilityResponse` | `getSensitiveDataOccurrencesAvailabilityResponseSchema` | `src/models/get-sensitive-data-occurrences-availability-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listFindings

- **Signature**: `listFindings(request?: Findings.ListFindingsRequest, options?: RequestOptions): ApiPromise<ListFindingsResponse, Findings.ListFindingsError>`
- **Wire**: `POST /findings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFindingsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `Findings.ListFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.ListFindingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsRequest` | `findingsRequestSchema` | `src/models/findings-request.ts` |
| `ListFindingsResponse` | `listFindingsResponseSchema` | `src/models/list-findings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

