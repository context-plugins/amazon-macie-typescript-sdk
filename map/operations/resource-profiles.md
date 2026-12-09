<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourceProfiles — operations

Accessor: `client.resourceProfiles` · Source: `src/resources/resource-profiles.ts` · 5 operations · Request and error types: namespace `ResourceProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getResourceProfile

- **Signature**: `getResourceProfile(request: ResourceProfiles.GetResourceProfileRequest, options?: RequestOptions): ApiPromise<GetResourceProfileResponse, ResourceProfiles.GetResourceProfileError>`
- **Wire**: `GET /resource-profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourceProfileResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ResourceProfiles.GetResourceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceProfiles.GetResourceProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourceProfileResponse` | `getResourceProfileResponseSchema` | `src/models/get-resource-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listResourceProfileArtifacts

- **Signature**: `listResourceProfileArtifacts(request: ResourceProfiles.ListResourceProfileArtifactsRequest, options?: RequestOptions): ApiPromise<ListResourceProfileArtifactsResponse, ResourceProfiles.ListResourceProfileArtifactsError>`
- **Wire**: `GET /resource-profiles/artifacts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListResourceProfileArtifactsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ResourceProfiles.ListResourceProfileArtifactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceProfiles.ListResourceProfileArtifactsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResourceProfileArtifactsResponse` | `listResourceProfileArtifactsResponseSchema` | `src/models/list-resource-profile-artifacts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listResourceProfileDetections

- **Signature**: `listResourceProfileDetections(request: ResourceProfiles.ListResourceProfileDetectionsRequest, options?: RequestOptions): ApiPromise<ListResourceProfileDetectionsResponse, ResourceProfiles.ListResourceProfileDetectionsError>`
- **Wire**: `GET /resource-profiles/detections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListResourceProfileDetectionsResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ResourceProfiles.ListResourceProfileDetectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceProfiles.ListResourceProfileDetectionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResourceProfileDetectionsResponse` | `listResourceProfileDetectionsResponseSchema` | `src/models/list-resource-profile-detections-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateResourceProfile

- **Signature**: `updateResourceProfile(request: ResourceProfiles.UpdateResourceProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ResourceProfiles.UpdateResourceProfileError>`
- **Wire**: `PATCH /resource-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ResourceProfiles.UpdateResourceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceProfiles.UpdateResourceProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `body` | `body` | `ResourceProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceProfilesRequest` | `resourceProfilesRequestSchema` | `src/models/resource-profiles-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateResourceProfileDetections

- **Signature**: `updateResourceProfileDetections(request: ResourceProfiles.UpdateResourceProfileDetectionsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ResourceProfiles.UpdateResourceProfileDetectionsError>`
- **Wire**: `PATCH /resource-profiles/detections`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `ResourceProfiles.UpdateResourceProfileDetectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceProfiles.UpdateResourceProfileDetectionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `body` | `body` | `ResourceProfilesDetectionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceProfilesDetectionsRequest` | `resourceProfilesDetectionsRequestSchema` | `src/models/resource-profiles-detections-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

