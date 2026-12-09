<!-- Generated file — do not edit; regenerated with the SDK. -->

# RevealConfigurationApi — operations

Accessor: `client.revealConfigurationApi` · Source: `src/resources/reveal-configuration-api.ts` · 2 operations · Request and error types: namespace `RevealConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRevealConfiguration

- **Signature**: `getRevealConfiguration(options?: RequestOptions): ApiPromise<GetRevealConfigurationResponse, RevealConfigurationApi.GetRevealConfigurationError>`
- **Wire**: `GET /reveal-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRevealConfigurationResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `RevealConfigurationApi.GetRevealConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRevealConfigurationResponse` | `getRevealConfigurationResponseSchema` | `src/models/get-reveal-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRevealConfiguration

- **Signature**: `updateRevealConfiguration(request?: RevealConfigurationApi.UpdateRevealConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateRevealConfigurationResponse, RevealConfigurationApi.UpdateRevealConfigurationError>`
- **Wire**: `PUT /reveal-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRevealConfigurationResponse`
- **Error**: `AmazonMacieError` with `kind: "api"`, an instance of `RevealConfigurationApi.UpdateRevealConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RevealConfigurationApi.UpdateRevealConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RevealConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RevealConfigurationRequest` | `revealConfigurationRequestSchema` | `src/models/reveal-configuration-request.ts` |
| `UpdateRevealConfigurationResponse` | `updateRevealConfigurationResponseSchema` | `src/models/update-reveal-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

