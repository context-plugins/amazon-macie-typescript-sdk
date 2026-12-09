<!-- Generated file — do not edit; regenerated with the SDK. -->

# ManagedDataIdentifiers — operations

Accessor: `client.managedDataIdentifiers` · Source: `src/resources/managed-data-identifiers.ts` · 1 operation · Request types: namespace `ManagedDataIdentifiers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-macie`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listManagedDataIdentifiers

- **Signature**: `listManagedDataIdentifiers(request?: ManagedDataIdentifiers.ListManagedDataIdentifiersRequest, options?: RequestOptions): ApiPromise<ListManagedDataIdentifiersResponse, ApiError>`
- **Wire**: `POST /managed-data-identifiers/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListManagedDataIdentifiersResponse`
- **Error**: `AmazonMacieError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedDataIdentifiers.ListManagedDataIdentifiersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ManagedDataIdentifiersListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ManagedDataIdentifiersListRequest` | `managedDataIdentifiersListRequestSchema` | `src/models/managed-data-identifiers-list-request.ts` |
| `ListManagedDataIdentifiersResponse` | `listManagedDataIdentifiersResponseSchema` | `src/models/list-managed-data-identifiers-response.ts` |

