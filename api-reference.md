# Reference

> Source: [AmazonMacieClient](src/client.ts)

## Admin

> Source: [Admin](src/resources/admin.ts)

<details>
<summary><code>describeOrganizationConfiguration(options?: RequestOptions): ApiPromise&lt;DescribeOrganizationConfigurationResponse, Admin.DescribeOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the Amazon Macie configuration settings for an organization in Organizations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.describeOrganizationConfiguration();
  // TODO: Handle 'response' of type DescribeOrganizationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Admin.DescribeOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.describeOrganizationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOrganizationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.describeOrganizationConfiguration()`

- **OnSuccess**: <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: throws <code>[Admin.DescribeOrganizationConfigurationError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.describeOrganizationConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOrganizationConfigurationResponse, Admin.DescribeOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableOrganizationAdminAccount(request: Admin.DisableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Admin.DisableOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.disableOrganizationAdminAccount({
    adminAccountId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Admin.DisableOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin
  .disableOrganizationAdminAccount({ adminAccountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>adminAccountId</code> | <code>string</code> | The Amazon Web Services account ID of the delegated Amazon Macie administrator account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.disableOrganizationAdminAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Admin.DisableOrganizationAdminAccountError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.disableOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Admin.DisableOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableOrganizationAdminAccount(request?: Admin.EnableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Admin.EnableOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.enableOrganizationAdminAccount();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Admin.EnableOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.enableOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AdminRequest](src/models/admin-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.enableOrganizationAdminAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Admin.EnableOrganizationAdminAccountError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.enableOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Admin.EnableOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOrganizationAdminAccounts(request?: Admin.ListOrganizationAdminAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListOrganizationAdminAccountsResponse, Admin.ListOrganizationAdminAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.listOrganizationAdminAccounts();
  // TODO: Handle 'response' of type ListOrganizationAdminAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Admin.ListOrganizationAdminAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.listOrganizationAdminAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOrganizationAdminAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.listOrganizationAdminAccounts(request)`

- **OnSuccess**: <code>[ListOrganizationAdminAccountsResponse](src/models/list-organization-admin-accounts-response.ts)</code>
- **OnError**: throws <code>[Admin.ListOrganizationAdminAccountsError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.listOrganizationAdminAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOrganizationAdminAccountsResponse, Admin.ListOrganizationAdminAccountsError&gt;</code>, with `result.value` of type <code>[ListOrganizationAdminAccountsResponse](src/models/list-organization-admin-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrganizationConfiguration(request?: Admin.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Admin.UpdateOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Amazon Macie configuration settings for an organization in Organizations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.updateOrganizationConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Admin.UpdateOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.updateOrganizationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AdminConfigurationRequest](src/models/admin-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.updateOrganizationConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Admin.UpdateOrganizationConfigurationError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.updateOrganizationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Admin.UpdateOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Administrator

> Source: [Administrator](src/resources/administrator.ts)

<details>
<summary><code>disassociateFromAdministratorAccount(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Administrator.DisassociateFromAdministratorAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a member account from its Amazon Macie administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.administrator.disassociateFromAdministratorAccount();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Administrator.DisassociateFromAdministratorAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.administrator.disassociateFromAdministratorAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.administrator.disassociateFromAdministratorAccount()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Administrator.DisassociateFromAdministratorAccountError](src/resources/administrator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.administrator.disassociateFromAdministratorAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Administrator.DisassociateFromAdministratorAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdministratorAccount(options?: RequestOptions): ApiPromise&lt;GetAdministratorAccountResponse, Administrator.GetAdministratorAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the Amazon Macie administrator account for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.administrator.getAdministratorAccount();
  // TODO: Handle 'response' of type GetAdministratorAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Administrator.GetAdministratorAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.administrator.getAdministratorAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAdministratorAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.administrator.getAdministratorAccount()`

- **OnSuccess**: <code>[GetAdministratorAccountResponse](src/models/get-administrator-account-response.ts)</code>
- **OnError**: throws <code>[Administrator.GetAdministratorAccountError](src/resources/administrator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.administrator.getAdministratorAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAdministratorAccountResponse, Administrator.GetAdministratorAccountError&gt;</code>, with `result.value` of type <code>[GetAdministratorAccountResponse](src/models/get-administrator-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AllowLists

> Source: [AllowLists](src/resources/allow-lists.ts)

<details>
<summary><code>createAllowList(request?: AllowLists.CreateAllowListRequest, options?: RequestOptions): ApiPromise&lt;CreateAllowListResponse, AllowLists.CreateAllowListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and defines the settings for an allow list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.allowLists.createAllowList();
  // TODO: Handle 'response' of type CreateAllowListResponse
} catch (err) {
  // TODO: Handle 'err' of type AllowLists.CreateAllowListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.allowLists.createAllowList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAllowListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AllowListsRequest](src/models/allow-lists-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.allowLists.createAllowList(request)`

- **OnSuccess**: <code>[CreateAllowListResponse](src/models/create-allow-list-response.ts)</code>
- **OnError**: throws <code>[AllowLists.CreateAllowListError](src/resources/allow-lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.allowLists.createAllowList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAllowListResponse, AllowLists.CreateAllowListError&gt;</code>, with `result.value` of type <code>[CreateAllowListResponse](src/models/create-allow-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAllowList(request: AllowLists.DeleteAllowListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AllowLists.DeleteAllowListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an allow list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.allowLists.deleteAllowList({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AllowLists.DeleteAllowListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.allowLists.deleteAllowList({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |
| <code>ignoreJobChecks?</code> | <code>string</code> | Specifies whether to force deletion of the allow list, even if active classification jobs are configured to use the list. When you try to delete an allow list, Amazon Macie checks for classification jobs that use the list and have a status other than COMPLETE or CANCELLED. By default, Macie rejects your request if any jobs meet these criteria. To skip these checks and delete the list, set this value to true. To delete the list only if no active jobs are configured to use it, set this value to false. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.allowLists.deleteAllowList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AllowLists.DeleteAllowListError](src/resources/allow-lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.allowLists.deleteAllowList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AllowLists.DeleteAllowListError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllowList(request: AllowLists.GetAllowListRequest, options?: RequestOptions): ApiPromise&lt;GetAllowListResponse, AllowLists.GetAllowListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the settings and status of an allow list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.allowLists.getAllowList({ id: "some example string" });
  // TODO: Handle 'response' of type GetAllowListResponse
} catch (err) {
  // TODO: Handle 'err' of type AllowLists.GetAllowListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.allowLists.getAllowList({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAllowListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.allowLists.getAllowList(request)`

- **OnSuccess**: <code>[GetAllowListResponse](src/models/get-allow-list-response.ts)</code>
- **OnError**: throws <code>[AllowLists.GetAllowListError](src/resources/allow-lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.allowLists.getAllowList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAllowListResponse, AllowLists.GetAllowListError&gt;</code>, with `result.value` of type <code>[GetAllowListResponse](src/models/get-allow-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllowLists(request?: AllowLists.ListAllowListsRequest, options?: RequestOptions): ApiPromise&lt;ListAllowListsResponse, AllowLists.ListAllowListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about all the allow lists for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.allowLists.listAllowLists();
  // TODO: Handle 'response' of type ListAllowListsResponse
} catch (err) {
  // TODO: Handle 'err' of type AllowLists.ListAllowListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.allowLists.listAllowLists().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAllowListsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.allowLists.listAllowLists(request)`

- **OnSuccess**: <code>[ListAllowListsResponse](src/models/list-allow-lists-response.ts)</code>
- **OnError**: throws <code>[AllowLists.ListAllowListsError](src/resources/allow-lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.allowLists.listAllowLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAllowListsResponse, AllowLists.ListAllowListsError&gt;</code>, with `result.value` of type <code>[ListAllowListsResponse](src/models/list-allow-lists-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAllowList(request: AllowLists.UpdateAllowListRequest, options?: RequestOptions): ApiPromise&lt;UpdateAllowListResponse, AllowLists.UpdateAllowListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the settings for an allow list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.allowLists.updateAllowList({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateAllowListResponse
} catch (err) {
  // TODO: Handle 'err' of type AllowLists.UpdateAllowListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.allowLists.updateAllowList({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAllowListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |
| <code>body?</code> | <code>[AllowListsRequestUpdateAllowList](src/models/allow-lists-request-update-allow-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.allowLists.updateAllowList(request)`

- **OnSuccess**: <code>[UpdateAllowListResponse](src/models/update-allow-list-response.ts)</code>
- **OnError**: throws <code>[AllowLists.UpdateAllowListError](src/resources/allow-lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.allowLists.updateAllowList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAllowListResponse, AllowLists.UpdateAllowListError&gt;</code>, with `result.value` of type <code>[UpdateAllowListResponse](src/models/update-allow-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AutomatedDiscovery

> Source: [AutomatedDiscovery](src/resources/automated-discovery.ts)

<details>
<summary><code>batchUpdateAutomatedDiscoveryAccounts(request?: AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsRequest, options?: RequestOptions): ApiPromise&lt;BatchUpdateAutomatedDiscoveryAccountsResponse, AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the status of automated sensitive data discovery for one or more accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automatedDiscovery.batchUpdateAutomatedDiscoveryAccounts();
  // TODO: Handle 'response' of type BatchUpdateAutomatedDiscoveryAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automatedDiscovery.batchUpdateAutomatedDiscoveryAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateAutomatedDiscoveryAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AutomatedDiscoveryAccountsRequest](src/models/automated-discovery-accounts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automatedDiscovery.batchUpdateAutomatedDiscoveryAccounts(request)`

- **OnSuccess**: <code>[BatchUpdateAutomatedDiscoveryAccountsResponse](src/models/batch-update-automated-discovery-accounts-response.ts)</code>
- **OnError**: throws <code>[AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError](src/resources/automated-discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automatedDiscovery.batchUpdateAutomatedDiscoveryAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateAutomatedDiscoveryAccountsResponse, AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError&gt;</code>, with `result.value` of type <code>[BatchUpdateAutomatedDiscoveryAccountsResponse](src/models/batch-update-automated-discovery-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAutomatedDiscoveryConfiguration(options?: RequestOptions): ApiPromise&lt;GetAutomatedDiscoveryConfigurationResponse, AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration settings and status of automated sensitive data discovery for an organization or standalone account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automatedDiscovery.getAutomatedDiscoveryConfiguration();
  // TODO: Handle 'response' of type GetAutomatedDiscoveryConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automatedDiscovery.getAutomatedDiscoveryConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAutomatedDiscoveryConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automatedDiscovery.getAutomatedDiscoveryConfiguration()`

- **OnSuccess**: <code>[GetAutomatedDiscoveryConfigurationResponse](src/models/get-automated-discovery-configuration-response.ts)</code>
- **OnError**: throws <code>[AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError](src/resources/automated-discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automatedDiscovery.getAutomatedDiscoveryConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAutomatedDiscoveryConfigurationResponse, AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError&gt;</code>, with `result.value` of type <code>[GetAutomatedDiscoveryConfigurationResponse](src/models/get-automated-discovery-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomatedDiscoveryAccounts(request?: AutomatedDiscovery.ListAutomatedDiscoveryAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListAutomatedDiscoveryAccountsResponse, AutomatedDiscovery.ListAutomatedDiscoveryAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of automated sensitive data discovery for one or more accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automatedDiscovery.listAutomatedDiscoveryAccounts();
  // TODO: Handle 'response' of type ListAutomatedDiscoveryAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type AutomatedDiscovery.ListAutomatedDiscoveryAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automatedDiscovery.listAutomatedDiscoveryAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAutomatedDiscoveryAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIds?</code> | <code>string[]</code> | The Amazon Web Services account ID for each account, for as many as 50 accounts. To retrieve the status for multiple accounts, append the accountIds parameter and argument for each account, separated by an ampersand (&amp;). To retrieve the status for all the accounts in an organization, omit this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automatedDiscovery.listAutomatedDiscoveryAccounts(request)`

- **OnSuccess**: <code>[ListAutomatedDiscoveryAccountsResponse](src/models/list-automated-discovery-accounts-response.ts)</code>
- **OnError**: throws <code>[AutomatedDiscovery.ListAutomatedDiscoveryAccountsError](src/resources/automated-discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automatedDiscovery.listAutomatedDiscoveryAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAutomatedDiscoveryAccountsResponse, AutomatedDiscovery.ListAutomatedDiscoveryAccountsError&gt;</code>, with `result.value` of type <code>[ListAutomatedDiscoveryAccountsResponse](src/models/list-automated-discovery-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAutomatedDiscoveryConfiguration(request?: AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the configuration settings and status of automated sensitive data discovery for an organization or standalone account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automatedDiscovery.updateAutomatedDiscoveryConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automatedDiscovery.updateAutomatedDiscoveryConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AutomatedDiscoveryConfigurationRequest](src/models/automated-discovery-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automatedDiscovery.updateAutomatedDiscoveryConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError](src/resources/automated-discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automatedDiscovery.updateAutomatedDiscoveryConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClassificationExportConfigurationApi

> Source: [ClassificationExportConfigurationApi](src/resources/classification-export-configuration-api.ts)

<details>
<summary><code>getClassificationExportConfiguration(options?: RequestOptions): ApiPromise&lt;GetClassificationExportConfigurationResponse, ClassificationExportConfigurationApi.GetClassificationExportConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration settings for storing data classification results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.classificationExportConfigurationApi.getClassificationExportConfiguration();
  // TODO: Handle 'response' of type GetClassificationExportConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type ClassificationExportConfigurationApi.GetClassificationExportConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.classificationExportConfigurationApi
  .getClassificationExportConfiguration()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClassificationExportConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.classificationExportConfigurationApi.getClassificationExportConfiguration()`

- **OnSuccess**: <code>[GetClassificationExportConfigurationResponse](src/models/get-classification-export-configuration-response.ts)</code>
- **OnError**: throws <code>[ClassificationExportConfigurationApi.GetClassificationExportConfigurationError](src/resources/classification-export-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.classificationExportConfigurationApi.getClassificationExportConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClassificationExportConfigurationResponse, ClassificationExportConfigurationApi.GetClassificationExportConfigurationError&gt;</code>, with `result.value` of type <code>[GetClassificationExportConfigurationResponse](src/models/get-classification-export-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putClassificationExportConfiguration(request?: ClassificationExportConfigurationApi.PutClassificationExportConfigurationRequest, options?: RequestOptions): ApiPromise&lt;PutClassificationExportConfigurationResponse, ClassificationExportConfigurationApi.PutClassificationExportConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates the configuration settings for storing data classification results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.classificationExportConfigurationApi.putClassificationExportConfiguration();
  // TODO: Handle 'response' of type PutClassificationExportConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type ClassificationExportConfigurationApi.PutClassificationExportConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.classificationExportConfigurationApi
  .putClassificationExportConfiguration()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutClassificationExportConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClassificationExportConfigurationRequest](src/models/classification-export-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.classificationExportConfigurationApi.putClassificationExportConfiguration(request)`

- **OnSuccess**: <code>[PutClassificationExportConfigurationResponse](src/models/put-classification-export-configuration-response.ts)</code>
- **OnError**: throws <code>[ClassificationExportConfigurationApi.PutClassificationExportConfigurationError](src/resources/classification-export-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.classificationExportConfigurationApi.putClassificationExportConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutClassificationExportConfigurationResponse, ClassificationExportConfigurationApi.PutClassificationExportConfigurationError&gt;</code>, with `result.value` of type <code>[PutClassificationExportConfigurationResponse](src/models/put-classification-export-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClassificationScopes

> Source: [ClassificationScopes](src/resources/classification-scopes.ts)

<details>
<summary><code>getClassificationScope(request: ClassificationScopes.GetClassificationScopeRequest, options?: RequestOptions): ApiPromise&lt;GetClassificationScopeResponse, ClassificationScopes.GetClassificationScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the classification scope settings for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.classificationScopes.getClassificationScope({ id: "some example string" });
  // TODO: Handle 'response' of type GetClassificationScopeResponse
} catch (err) {
  // TODO: Handle 'err' of type ClassificationScopes.GetClassificationScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.classificationScopes
  .getClassificationScope({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClassificationScopeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.classificationScopes.getClassificationScope(request)`

- **OnSuccess**: <code>[GetClassificationScopeResponse](src/models/get-classification-scope-response.ts)</code>
- **OnError**: throws <code>[ClassificationScopes.GetClassificationScopeError](src/resources/classification-scopes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.classificationScopes.getClassificationScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClassificationScopeResponse, ClassificationScopes.GetClassificationScopeError&gt;</code>, with `result.value` of type <code>[GetClassificationScopeResponse](src/models/get-classification-scope-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClassificationScopes(request?: ClassificationScopes.ListClassificationScopesRequest, options?: RequestOptions): ApiPromise&lt;ListClassificationScopesResponse, ClassificationScopes.ListClassificationScopesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about the classification scope for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.classificationScopes.listClassificationScopes();
  // TODO: Handle 'response' of type ListClassificationScopesResponse
} catch (err) {
  // TODO: Handle 'err' of type ClassificationScopes.ListClassificationScopesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.classificationScopes.listClassificationScopes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClassificationScopesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name?</code> | <code>string</code> | The name of the classification scope to retrieve the unique identifier for. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.classificationScopes.listClassificationScopes(request)`

- **OnSuccess**: <code>[ListClassificationScopesResponse](src/models/list-classification-scopes-response.ts)</code>
- **OnError**: throws <code>[ClassificationScopes.ListClassificationScopesError](src/resources/classification-scopes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.classificationScopes.listClassificationScopes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClassificationScopesResponse, ClassificationScopes.ListClassificationScopesError&gt;</code>, with `result.value` of type <code>[ListClassificationScopesResponse](src/models/list-classification-scopes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateClassificationScope(request: ClassificationScopes.UpdateClassificationScopeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ClassificationScopes.UpdateClassificationScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the classification scope settings for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.classificationScopes.updateClassificationScope({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ClassificationScopes.UpdateClassificationScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.classificationScopes
  .updateClassificationScope({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |
| <code>body?</code> | <code>[ClassificationScopesRequest](src/models/classification-scopes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.classificationScopes.updateClassificationScope(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ClassificationScopes.UpdateClassificationScopeError](src/resources/classification-scopes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.classificationScopes.updateClassificationScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ClassificationScopes.UpdateClassificationScopeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomDataIdentifiersApi

> Source: [CustomDataIdentifiersApi](src/resources/custom-data-identifiers-api.ts)

<details>
<summary><code>batchGetCustomDataIdentifiers(request?: CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersRequest, options?: RequestOptions): ApiPromise&lt;BatchGetCustomDataIdentifiersResponse, CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about one or more custom data identifiers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataIdentifiersApi.batchGetCustomDataIdentifiers();
  // TODO: Handle 'response' of type BatchGetCustomDataIdentifiersResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataIdentifiersApi.batchGetCustomDataIdentifiers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetCustomDataIdentifiersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDataIdentifiersGetRequest](src/models/custom-data-identifiers-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataIdentifiersApi.batchGetCustomDataIdentifiers(request)`

- **OnSuccess**: <code>[BatchGetCustomDataIdentifiersResponse](src/models/batch-get-custom-data-identifiers-response.ts)</code>
- **OnError**: throws <code>[CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError](src/resources/custom-data-identifiers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataIdentifiersApi.batchGetCustomDataIdentifiers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetCustomDataIdentifiersResponse, CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError&gt;</code>, with `result.value` of type <code>[BatchGetCustomDataIdentifiersResponse](src/models/batch-get-custom-data-identifiers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomDataIdentifier(request?: CustomDataIdentifiersApi.CreateCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise&lt;CreateCustomDataIdentifierResponse, CustomDataIdentifiersApi.CreateCustomDataIdentifierError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and defines the criteria and other settings for a custom data identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataIdentifiersApi.createCustomDataIdentifier();
  // TODO: Handle 'response' of type CreateCustomDataIdentifierResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDataIdentifiersApi.CreateCustomDataIdentifierError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataIdentifiersApi.createCustomDataIdentifier().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCustomDataIdentifierResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDataIdentifiersRequest](src/models/custom-data-identifiers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataIdentifiersApi.createCustomDataIdentifier(request)`

- **OnSuccess**: <code>[CreateCustomDataIdentifierResponse](src/models/create-custom-data-identifier-response.ts)</code>
- **OnError**: throws <code>[CustomDataIdentifiersApi.CreateCustomDataIdentifierError](src/resources/custom-data-identifiers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataIdentifiersApi.createCustomDataIdentifier(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCustomDataIdentifierResponse, CustomDataIdentifiersApi.CreateCustomDataIdentifierError&gt;</code>, with `result.value` of type <code>[CreateCustomDataIdentifierResponse](src/models/create-custom-data-identifier-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomDataIdentifier(request: CustomDataIdentifiersApi.DeleteCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataIdentifiersApi.DeleteCustomDataIdentifierError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Soft deletes a custom data identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataIdentifiersApi.deleteCustomDataIdentifier({
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataIdentifiersApi.DeleteCustomDataIdentifierError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataIdentifiersApi
  .deleteCustomDataIdentifier({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataIdentifiersApi.deleteCustomDataIdentifier(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataIdentifiersApi.DeleteCustomDataIdentifierError](src/resources/custom-data-identifiers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataIdentifiersApi.deleteCustomDataIdentifier(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataIdentifiersApi.DeleteCustomDataIdentifierError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomDataIdentifier(request: CustomDataIdentifiersApi.GetCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise&lt;GetCustomDataIdentifierResponse, CustomDataIdentifiersApi.GetCustomDataIdentifierError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the criteria and other settings for a custom data identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataIdentifiersApi.getCustomDataIdentifier({
    id: "some example string",
  });
  // TODO: Handle 'response' of type GetCustomDataIdentifierResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDataIdentifiersApi.GetCustomDataIdentifierError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataIdentifiersApi
  .getCustomDataIdentifier({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCustomDataIdentifierResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataIdentifiersApi.getCustomDataIdentifier(request)`

- **OnSuccess**: <code>[GetCustomDataIdentifierResponse](src/models/get-custom-data-identifier-response.ts)</code>
- **OnError**: throws <code>[CustomDataIdentifiersApi.GetCustomDataIdentifierError](src/resources/custom-data-identifiers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataIdentifiersApi.getCustomDataIdentifier(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCustomDataIdentifierResponse, CustomDataIdentifiersApi.GetCustomDataIdentifierError&gt;</code>, with `result.value` of type <code>[GetCustomDataIdentifierResponse](src/models/get-custom-data-identifier-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomDataIdentifiers(request?: CustomDataIdentifiersApi.ListCustomDataIdentifiersRequest, options?: RequestOptions): ApiPromise&lt;ListCustomDataIdentifiersResponse, CustomDataIdentifiersApi.ListCustomDataIdentifiersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about the custom data identifiers for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataIdentifiersApi.listCustomDataIdentifiers();
  // TODO: Handle 'response' of type ListCustomDataIdentifiersResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDataIdentifiersApi.ListCustomDataIdentifiersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataIdentifiersApi.listCustomDataIdentifiers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomDataIdentifiersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDataIdentifiersListRequest](src/models/custom-data-identifiers-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataIdentifiersApi.listCustomDataIdentifiers(request)`

- **OnSuccess**: <code>[ListCustomDataIdentifiersResponse](src/models/list-custom-data-identifiers-response.ts)</code>
- **OnError**: throws <code>[CustomDataIdentifiersApi.ListCustomDataIdentifiersError](src/resources/custom-data-identifiers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataIdentifiersApi.listCustomDataIdentifiers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomDataIdentifiersResponse, CustomDataIdentifiersApi.ListCustomDataIdentifiersError&gt;</code>, with `result.value` of type <code>[ListCustomDataIdentifiersResponse](src/models/list-custom-data-identifiers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testCustomDataIdentifier(request?: CustomDataIdentifiersApi.TestCustomDataIdentifierRequest, options?: RequestOptions): ApiPromise&lt;TestCustomDataIdentifierResponse, CustomDataIdentifiersApi.TestCustomDataIdentifierError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests criteria for a custom data identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataIdentifiersApi.testCustomDataIdentifier();
  // TODO: Handle 'response' of type TestCustomDataIdentifierResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDataIdentifiersApi.TestCustomDataIdentifierError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataIdentifiersApi.testCustomDataIdentifier().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TestCustomDataIdentifierResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDataIdentifiersTestRequest](src/models/custom-data-identifiers-test-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataIdentifiersApi.testCustomDataIdentifier(request)`

- **OnSuccess**: <code>[TestCustomDataIdentifierResponse](src/models/test-custom-data-identifier-response.ts)</code>
- **OnError**: throws <code>[CustomDataIdentifiersApi.TestCustomDataIdentifierError](src/resources/custom-data-identifiers-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataIdentifiersApi.testCustomDataIdentifier(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TestCustomDataIdentifierResponse, CustomDataIdentifiersApi.TestCustomDataIdentifierError&gt;</code>, with `result.value` of type <code>[TestCustomDataIdentifierResponse](src/models/test-custom-data-identifier-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataSources

> Source: [DataSources](src/resources/data-sources.ts)

<details>
<summary><code>describeBuckets(request?: DataSources.DescribeBucketsRequest, options?: RequestOptions): ApiPromise&lt;DescribeBucketsResponse, DataSources.DescribeBucketsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) statistical data and other information about one or more S3 buckets that Amazon Macie monitors and analyzes for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.describeBuckets();
  // TODO: Handle 'response' of type DescribeBucketsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSources.DescribeBucketsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.describeBuckets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeBucketsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DatasourcesS3Request](src/models/datasources-s3-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.describeBuckets(request)`

- **OnSuccess**: <code>[DescribeBucketsResponse](src/models/describe-buckets-response.ts)</code>
- **OnError**: throws <code>[DataSources.DescribeBucketsError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.describeBuckets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeBucketsResponse, DataSources.DescribeBucketsError&gt;</code>, with `result.value` of type <code>[DescribeBucketsResponse](src/models/describe-buckets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBucketStatistics(request?: DataSources.GetBucketStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetBucketStatisticsResponse, DataSources.GetBucketStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) aggregated statistical data about all the S3 buckets that Amazon Macie monitors and analyzes for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.getBucketStatistics();
  // TODO: Handle 'response' of type GetBucketStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSources.GetBucketStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.getBucketStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBucketStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DatasourcesS3StatisticsRequest](src/models/datasources-s3-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.getBucketStatistics(request)`

- **OnSuccess**: <code>[GetBucketStatisticsResponse](src/models/get-bucket-statistics-response.ts)</code>
- **OnError**: throws <code>[DataSources.GetBucketStatisticsError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.getBucketStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBucketStatisticsResponse, DataSources.GetBucketStatisticsError&gt;</code>, with `result.value` of type <code>[GetBucketStatisticsResponse](src/models/get-bucket-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchResources(request?: DataSources.SearchResourcesRequest, options?: RequestOptions): ApiPromise&lt;SearchResourcesResponse, DataSources.SearchResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) statistical data and other information about Amazon Web Services resources that Amazon Macie monitors and analyzes for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.searchResources();
  // TODO: Handle 'response' of type SearchResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSources.SearchResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.searchResources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DatasourcesSearchResourcesRequest](src/models/datasources-search-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.searchResources(request)`

- **OnSuccess**: <code>[SearchResourcesResponse](src/models/search-resources-response.ts)</code>
- **OnError**: throws <code>[DataSources.SearchResourcesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.searchResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchResourcesResponse, DataSources.SearchResourcesError&gt;</code>, with `result.value` of type <code>[SearchResourcesResponse](src/models/search-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Findings

> Source: [Findings](src/resources/findings.ts)

<details>
<summary><code>createSampleFindings(request?: Findings.CreateSampleFindingsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Findings.CreateSampleFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates sample findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.createSampleFindings();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Findings.CreateSampleFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.createSampleFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsSampleRequest](src/models/findings-sample-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.createSampleFindings(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Findings.CreateSampleFindingsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.createSampleFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Findings.CreateSampleFindingsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingStatistics(request?: Findings.GetFindingStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetFindingStatisticsResponse, Findings.GetFindingStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) aggregated statistical data about findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getFindingStatistics();
  // TODO: Handle 'response' of type GetFindingStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetFindingStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.getFindingStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsStatisticsRequest](src/models/findings-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getFindingStatistics(request)`

- **OnSuccess**: <code>[GetFindingStatisticsResponse](src/models/get-finding-statistics-response.ts)</code>
- **OnError**: throws <code>[Findings.GetFindingStatisticsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getFindingStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingStatisticsResponse, Findings.GetFindingStatisticsError&gt;</code>, with `result.value` of type <code>[GetFindingStatisticsResponse](src/models/get-finding-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindings(request?: Findings.GetFindingsRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsResponse, Findings.GetFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details of one or more findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getFindings();
  // TODO: Handle 'response' of type GetFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.getFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsDescribeRequest](src/models/findings-describe-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getFindings(request)`

- **OnSuccess**: <code>[GetFindingsResponse](src/models/get-findings-response.ts)</code>
- **OnError**: throws <code>[Findings.GetFindingsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsResponse, Findings.GetFindingsError&gt;</code>, with `result.value` of type <code>[GetFindingsResponse](src/models/get-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSensitiveDataOccurrences(request: Findings.GetSensitiveDataOccurrencesRequest, options?: RequestOptions): ApiPromise&lt;GetSensitiveDataOccurrencesResponse, Findings.GetSensitiveDataOccurrencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves occurrences of sensitive data reported by a finding.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getSensitiveDataOccurrences({ findingId: "some example string" });
  // TODO: Handle 'response' of type GetSensitiveDataOccurrencesResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetSensitiveDataOccurrencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .getSensitiveDataOccurrences({ findingId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSensitiveDataOccurrencesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>findingId</code> | <code>string</code> | The unique identifier for the finding. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getSensitiveDataOccurrences(request)`

- **OnSuccess**: <code>[GetSensitiveDataOccurrencesResponse](src/models/get-sensitive-data-occurrences-response.ts)</code>
- **OnError**: throws <code>[Findings.GetSensitiveDataOccurrencesError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getSensitiveDataOccurrences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSensitiveDataOccurrencesResponse, Findings.GetSensitiveDataOccurrencesError&gt;</code>, with `result.value` of type <code>[GetSensitiveDataOccurrencesResponse](src/models/get-sensitive-data-occurrences-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSensitiveDataOccurrencesAvailability(request: Findings.GetSensitiveDataOccurrencesAvailabilityRequest, options?: RequestOptions): ApiPromise&lt;GetSensitiveDataOccurrencesAvailabilityResponse, Findings.GetSensitiveDataOccurrencesAvailabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether occurrences of sensitive data can be retrieved for a finding.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getSensitiveDataOccurrencesAvailability({
    findingId: "some example string",
  });
  // TODO: Handle 'response' of type GetSensitiveDataOccurrencesAvailabilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetSensitiveDataOccurrencesAvailabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .getSensitiveDataOccurrencesAvailability({ findingId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSensitiveDataOccurrencesAvailabilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>findingId</code> | <code>string</code> | The unique identifier for the finding. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getSensitiveDataOccurrencesAvailability(request)`

- **OnSuccess**: <code>[GetSensitiveDataOccurrencesAvailabilityResponse](src/models/get-sensitive-data-occurrences-availability-response.ts)</code>
- **OnError**: throws <code>[Findings.GetSensitiveDataOccurrencesAvailabilityError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getSensitiveDataOccurrencesAvailability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSensitiveDataOccurrencesAvailabilityResponse, Findings.GetSensitiveDataOccurrencesAvailabilityError&gt;</code>, with `result.value` of type <code>[GetSensitiveDataOccurrencesAvailabilityResponse](src/models/get-sensitive-data-occurrences-availability-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindings(request?: Findings.ListFindingsRequest, options?: RequestOptions): ApiPromise&lt;ListFindingsResponse, Findings.ListFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about one or more findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.listFindings();
  // TODO: Handle 'response' of type ListFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.ListFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.listFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsRequest](src/models/findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.listFindings(request)`

- **OnSuccess**: <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: throws <code>[Findings.ListFindingsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.listFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsResponse, Findings.ListFindingsError&gt;</code>, with `result.value` of type <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FindingsPublicationConfiguration

> Source: [FindingsPublicationConfiguration](src/resources/findings-publication-configuration.ts)

<details>
<summary><code>getFindingsPublicationConfiguration(options?: RequestOptions): ApiPromise&lt;GetFindingsPublicationConfigurationResponse, FindingsPublicationConfiguration.GetFindingsPublicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration settings for publishing findings to Security Hub.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsPublicationConfiguration.getFindingsPublicationConfiguration();
  // TODO: Handle 'response' of type GetFindingsPublicationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type FindingsPublicationConfiguration.GetFindingsPublicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsPublicationConfiguration
  .getFindingsPublicationConfiguration()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsPublicationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsPublicationConfiguration.getFindingsPublicationConfiguration()`

- **OnSuccess**: <code>[GetFindingsPublicationConfigurationResponse](src/models/get-findings-publication-configuration-response.ts)</code>
- **OnError**: throws <code>[FindingsPublicationConfiguration.GetFindingsPublicationConfigurationError](src/resources/findings-publication-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsPublicationConfiguration.getFindingsPublicationConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsPublicationConfigurationResponse, FindingsPublicationConfiguration.GetFindingsPublicationConfigurationError&gt;</code>, with `result.value` of type <code>[GetFindingsPublicationConfigurationResponse](src/models/get-findings-publication-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putFindingsPublicationConfiguration(request?: FindingsPublicationConfiguration.PutFindingsPublicationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, FindingsPublicationConfiguration.PutFindingsPublicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration settings for publishing findings to Security Hub.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsPublicationConfiguration.putFindingsPublicationConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type FindingsPublicationConfiguration.PutFindingsPublicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsPublicationConfiguration
  .putFindingsPublicationConfiguration()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsPublicationConfigurationRequest](src/models/findings-publication-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsPublicationConfiguration.putFindingsPublicationConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[FindingsPublicationConfiguration.PutFindingsPublicationConfigurationError](src/resources/findings-publication-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsPublicationConfiguration.putFindingsPublicationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, FindingsPublicationConfiguration.PutFindingsPublicationConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Findingsfilters

> Source: [Findingsfilters](src/resources/findingsfilters.ts)

<details>
<summary><code>createFindingsFilter(request?: Findingsfilters.CreateFindingsFilterRequest, options?: RequestOptions): ApiPromise&lt;CreateFindingsFilterResponse, Findingsfilters.CreateFindingsFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and defines the criteria and other settings for a findings filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsfilters.createFindingsFilter();
  // TODO: Handle 'response' of type CreateFindingsFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Findingsfilters.CreateFindingsFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsfilters.createFindingsFilter().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFindingsFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsfiltersRequest](src/models/findingsfilters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsfilters.createFindingsFilter(request)`

- **OnSuccess**: <code>[CreateFindingsFilterResponse](src/models/create-findings-filter-response.ts)</code>
- **OnError**: throws <code>[Findingsfilters.CreateFindingsFilterError](src/resources/findingsfilters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsfilters.createFindingsFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFindingsFilterResponse, Findingsfilters.CreateFindingsFilterError&gt;</code>, with `result.value` of type <code>[CreateFindingsFilterResponse](src/models/create-findings-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFindingsFilter(request: Findingsfilters.DeleteFindingsFilterRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Findingsfilters.DeleteFindingsFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a findings filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsfilters.deleteFindingsFilter({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Findingsfilters.DeleteFindingsFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsfilters.deleteFindingsFilter({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsfilters.deleteFindingsFilter(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Findingsfilters.DeleteFindingsFilterError](src/resources/findingsfilters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsfilters.deleteFindingsFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Findingsfilters.DeleteFindingsFilterError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingsFilter(request: Findingsfilters.GetFindingsFilterRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsFilterResponse, Findingsfilters.GetFindingsFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the criteria and other settings for a findings filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsfilters.getFindingsFilter({ id: "some example string" });
  // TODO: Handle 'response' of type GetFindingsFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Findingsfilters.GetFindingsFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsfilters.getFindingsFilter({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsfilters.getFindingsFilter(request)`

- **OnSuccess**: <code>[GetFindingsFilterResponse](src/models/get-findings-filter-response.ts)</code>
- **OnError**: throws <code>[Findingsfilters.GetFindingsFilterError](src/resources/findingsfilters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsfilters.getFindingsFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsFilterResponse, Findingsfilters.GetFindingsFilterError&gt;</code>, with `result.value` of type <code>[GetFindingsFilterResponse](src/models/get-findings-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindingsFilters(request?: Findingsfilters.ListFindingsFiltersRequest, options?: RequestOptions): ApiPromise&lt;ListFindingsFiltersResponse, Findingsfilters.ListFindingsFiltersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about all the findings filters for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsfilters.listFindingsFilters();
  // TODO: Handle 'response' of type ListFindingsFiltersResponse
} catch (err) {
  // TODO: Handle 'err' of type Findingsfilters.ListFindingsFiltersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsfilters.listFindingsFilters().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsFiltersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsfilters.listFindingsFilters(request)`

- **OnSuccess**: <code>[ListFindingsFiltersResponse](src/models/list-findings-filters-response.ts)</code>
- **OnError**: throws <code>[Findingsfilters.ListFindingsFiltersError](src/resources/findingsfilters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsfilters.listFindingsFilters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsFiltersResponse, Findingsfilters.ListFindingsFiltersError&gt;</code>, with `result.value` of type <code>[ListFindingsFiltersResponse](src/models/list-findings-filters-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFindingsFilter(request: Findingsfilters.UpdateFindingsFilterRequest, options?: RequestOptions): ApiPromise&lt;UpdateFindingsFilterResponse, Findingsfilters.UpdateFindingsFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the criteria and other settings for a findings filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findingsfilters.updateFindingsFilter({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateFindingsFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Findingsfilters.UpdateFindingsFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findingsfilters.updateFindingsFilter({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFindingsFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |
| <code>body?</code> | <code>[FindingsfiltersRequestUpdateFindingsFilter](src/models/findingsfilters-request-update-findings-filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findingsfilters.updateFindingsFilter(request)`

- **OnSuccess**: <code>[UpdateFindingsFilterResponse](src/models/update-findings-filter-response.ts)</code>
- **OnError**: throws <code>[Findingsfilters.UpdateFindingsFilterError](src/resources/findingsfilters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findingsfilters.updateFindingsFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFindingsFilterResponse, Findingsfilters.UpdateFindingsFilterError&gt;</code>, with `result.value` of type <code>[UpdateFindingsFilterResponse](src/models/update-findings-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Invitations

> Source: [Invitations](src/resources/invitations.ts)

<details>
<summary><code>acceptInvitation(request?: Invitations.AcceptInvitationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Invitations.AcceptInvitationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts an Amazon Macie membership invitation that was received from a specific account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.acceptInvitation();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Invitations.AcceptInvitationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.acceptInvitation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationsAcceptRequest](src/models/invitations-accept-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.acceptInvitation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Invitations.AcceptInvitationError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.acceptInvitation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Invitations.AcceptInvitationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInvitations(request?: Invitations.CreateInvitationsRequest, options?: RequestOptions): ApiPromise&lt;CreateInvitationsResponse, Invitations.CreateInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an Amazon Macie membership invitation to one or more accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.createInvitations();
  // TODO: Handle 'response' of type CreateInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Invitations.CreateInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.createInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationsRequest](src/models/invitations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.createInvitations(request)`

- **OnSuccess**: <code>[CreateInvitationsResponse](src/models/create-invitations-response.ts)</code>
- **OnError**: throws <code>[Invitations.CreateInvitationsError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.createInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInvitationsResponse, Invitations.CreateInvitationsError&gt;</code>, with `result.value` of type <code>[CreateInvitationsResponse](src/models/create-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>declineInvitations(request?: Invitations.DeclineInvitationsRequest, options?: RequestOptions): ApiPromise&lt;DeclineInvitationsResponse, Invitations.DeclineInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Declines Amazon Macie membership invitations that were received from specific accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.declineInvitations();
  // TODO: Handle 'response' of type DeclineInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Invitations.DeclineInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.declineInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeclineInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationsDeclineRequest](src/models/invitations-decline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.declineInvitations(request)`

- **OnSuccess**: <code>[DeclineInvitationsResponse](src/models/decline-invitations-response.ts)</code>
- **OnError**: throws <code>[Invitations.DeclineInvitationsError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.declineInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeclineInvitationsResponse, Invitations.DeclineInvitationsError&gt;</code>, with `result.value` of type <code>[DeclineInvitationsResponse](src/models/decline-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInvitations(request?: Invitations.DeleteInvitationsRequest, options?: RequestOptions): ApiPromise&lt;DeleteInvitationsResponse, Invitations.DeleteInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes Amazon Macie membership invitations that were received from specific accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.deleteInvitations();
  // TODO: Handle 'response' of type DeleteInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Invitations.DeleteInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.deleteInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationsDeleteRequest](src/models/invitations-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.deleteInvitations(request)`

- **OnSuccess**: <code>[DeleteInvitationsResponse](src/models/delete-invitations-response.ts)</code>
- **OnError**: throws <code>[Invitations.DeleteInvitationsError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.deleteInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteInvitationsResponse, Invitations.DeleteInvitationsError&gt;</code>, with `result.value` of type <code>[DeleteInvitationsResponse](src/models/delete-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInvitationsCount(options?: RequestOptions): ApiPromise&lt;GetInvitationsCountResponse, Invitations.GetInvitationsCountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the count of Amazon Macie membership invitations that were received by an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.getInvitationsCount();
  // TODO: Handle 'response' of type GetInvitationsCountResponse
} catch (err) {
  // TODO: Handle 'err' of type Invitations.GetInvitationsCountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.getInvitationsCount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInvitationsCountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.getInvitationsCount()`

- **OnSuccess**: <code>[GetInvitationsCountResponse](src/models/get-invitations-count-response.ts)</code>
- **OnError**: throws <code>[Invitations.GetInvitationsCountError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.getInvitationsCount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInvitationsCountResponse, Invitations.GetInvitationsCountError&gt;</code>, with `result.value` of type <code>[GetInvitationsCountResponse](src/models/get-invitations-count-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvitations(request?: Invitations.ListInvitationsRequest, options?: RequestOptions): ApiPromise&lt;ListInvitationsResponse, Invitations.ListInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about Amazon Macie membership invitations that were received by an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.listInvitations();
  // TODO: Handle 'response' of type ListInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Invitations.ListInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.listInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.listInvitations(request)`

- **OnSuccess**: <code>[ListInvitationsResponse](src/models/list-invitations-response.ts)</code>
- **OnError**: throws <code>[Invitations.ListInvitationsError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.listInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInvitationsResponse, Invitations.ListInvitationsError&gt;</code>, with `result.value` of type <code>[ListInvitationsResponse](src/models/list-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>createClassificationJob(request?: Jobs.CreateClassificationJobRequest, options?: RequestOptions): ApiPromise&lt;CreateClassificationJobResponse, Jobs.CreateClassificationJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and defines the settings for a classification job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.createClassificationJob();
  // TODO: Handle 'response' of type CreateClassificationJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CreateClassificationJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.createClassificationJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateClassificationJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[JobsRequest](src/models/jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.createClassificationJob(request)`

- **OnSuccess**: <code>[CreateClassificationJobResponse](src/models/create-classification-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CreateClassificationJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.createClassificationJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateClassificationJobResponse, Jobs.CreateClassificationJobError&gt;</code>, with `result.value` of type <code>[CreateClassificationJobResponse](src/models/create-classification-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeClassificationJob(request: Jobs.DescribeClassificationJobRequest, options?: RequestOptions): ApiPromise&lt;DescribeClassificationJobResponse, Jobs.DescribeClassificationJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status and settings for a classification job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeClassificationJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type DescribeClassificationJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeClassificationJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.describeClassificationJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeClassificationJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier for the classification job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeClassificationJob(request)`

- **OnSuccess**: <code>[DescribeClassificationJobResponse](src/models/describe-classification-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeClassificationJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeClassificationJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeClassificationJobResponse, Jobs.DescribeClassificationJobError&gt;</code>, with `result.value` of type <code>[DescribeClassificationJobResponse](src/models/describe-classification-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClassificationJobs(request?: Jobs.ListClassificationJobsRequest, options?: RequestOptions): ApiPromise&lt;ListClassificationJobsResponse, Jobs.ListClassificationJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about one or more classification jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listClassificationJobs();
  // TODO: Handle 'response' of type ListClassificationJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListClassificationJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listClassificationJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClassificationJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[JobsListRequest](src/models/jobs-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listClassificationJobs(request)`

- **OnSuccess**: <code>[ListClassificationJobsResponse](src/models/list-classification-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListClassificationJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listClassificationJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClassificationJobsResponse, Jobs.ListClassificationJobsError&gt;</code>, with `result.value` of type <code>[ListClassificationJobsResponse](src/models/list-classification-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateClassificationJob(request: Jobs.UpdateClassificationJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Jobs.UpdateClassificationJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the status of a classification job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.updateClassificationJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Jobs.UpdateClassificationJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.updateClassificationJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier for the classification job. |
| <code>body?</code> | <code>[JobsRequestUpdateClassificationJob](src/models/jobs-request-update-classification-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.updateClassificationJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Jobs.UpdateClassificationJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.updateClassificationJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Jobs.UpdateClassificationJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Macie

> Source: [Macie](src/resources/macie.ts)

<details>
<summary><code>disableMacie(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Macie.DisableMacieError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables Amazon Macie and deletes all settings and resources for a Macie account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.macie.disableMacie();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Macie.DisableMacieError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.macie.disableMacie().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.macie.disableMacie()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Macie.DisableMacieError](src/resources/macie.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.macie.disableMacie().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Macie.DisableMacieError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableMacie(request?: Macie.EnableMacieRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Macie.EnableMacieError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables Amazon Macie and specifies the configuration settings for a Macie account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.macie.enableMacie();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Macie.EnableMacieError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.macie.enableMacie().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MacieRequest](src/models/macie-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.macie.enableMacie(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Macie.EnableMacieError](src/resources/macie.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.macie.enableMacie(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Macie.EnableMacieError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMacieSession(options?: RequestOptions): ApiPromise&lt;GetMacieSessionResponse, Macie.GetMacieSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status and configuration settings for an Amazon Macie account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.macie.getMacieSession();
  // TODO: Handle 'response' of type GetMacieSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Macie.GetMacieSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.macie.getMacieSession().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMacieSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.macie.getMacieSession()`

- **OnSuccess**: <code>[GetMacieSessionResponse](src/models/get-macie-session-response.ts)</code>
- **OnError**: throws <code>[Macie.GetMacieSessionError](src/resources/macie.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.macie.getMacieSession().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMacieSessionResponse, Macie.GetMacieSessionError&gt;</code>, with `result.value` of type <code>[GetMacieSessionResponse](src/models/get-macie-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMacieSession(request?: Macie.UpdateMacieSessionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Macie.UpdateMacieSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Suspends or re-enables Amazon Macie, or updates the configuration settings for a Macie account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.macie.updateMacieSession();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Macie.UpdateMacieSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.macie.updateMacieSession().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MacieRequestUpdateMacieSession](src/models/macie-request-update-macie-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.macie.updateMacieSession(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Macie.UpdateMacieSessionError](src/resources/macie.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.macie.updateMacieSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Macie.UpdateMacieSessionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMemberSession(request: Macie.UpdateMemberSessionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Macie.UpdateMemberSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables an Amazon Macie administrator to suspend or re-enable Macie for a member account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.macie.updateMemberSession({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Macie.UpdateMemberSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.macie.updateMemberSession({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |
| <code>body?</code> | <code>[MacieMembersRequest](src/models/macie-members-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.macie.updateMemberSession(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Macie.UpdateMemberSessionError](src/resources/macie.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.macie.updateMemberSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Macie.UpdateMemberSessionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ManagedDataIdentifiers

> Source: [ManagedDataIdentifiers](src/resources/managed-data-identifiers.ts)

<details>
<summary><code>listManagedDataIdentifiers(request?: ManagedDataIdentifiers.ListManagedDataIdentifiersRequest, options?: RequestOptions): ApiPromise&lt;ListManagedDataIdentifiersResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about all the managed data identifiers that Amazon Macie currently provides.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.managedDataIdentifiers.listManagedDataIdentifiers();
  // TODO: Handle 'response' of type ListManagedDataIdentifiersResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedDataIdentifiers.listManagedDataIdentifiers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListManagedDataIdentifiersResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ManagedDataIdentifiersListRequest](src/models/managed-data-identifiers-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedDataIdentifiers.listManagedDataIdentifiers(request)`

- **OnSuccess**: <code>[ListManagedDataIdentifiersResponse](src/models/list-managed-data-identifiers-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.managedDataIdentifiers.listManagedDataIdentifiers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListManagedDataIdentifiersResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListManagedDataIdentifiersResponse](src/models/list-managed-data-identifiers-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Master

> Source: [Master](src/resources/master.ts)

<details>
<summary><code>disassociateFromMasterAccount(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Master.DisassociateFromMasterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

(Deprecated) Disassociates a member account from its Amazon Macie administrator account. This operation has been replaced by the DisassociateFromAdministratorAccount operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.master.disassociateFromMasterAccount();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Master.DisassociateFromMasterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.master.disassociateFromMasterAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.master.disassociateFromMasterAccount()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Master.DisassociateFromMasterAccountError](src/resources/master.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.master.disassociateFromMasterAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Master.DisassociateFromMasterAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMasterAccount(options?: RequestOptions): ApiPromise&lt;GetMasterAccountResponse, Master.GetMasterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

(Deprecated) Retrieves information about the Amazon Macie administrator account for an account. This operation has been replaced by the GetAdministratorAccount operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.master.getMasterAccount();
  // TODO: Handle 'response' of type GetMasterAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Master.GetMasterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.master.getMasterAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMasterAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.master.getMasterAccount()`

- **OnSuccess**: <code>[GetMasterAccountResponse](src/models/get-master-account-response.ts)</code>
- **OnError**: throws <code>[Master.GetMasterAccountError](src/resources/master.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.master.getMasterAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMasterAccountResponse, Master.GetMasterAccountError&gt;</code>, with `result.value` of type <code>[GetMasterAccountResponse](src/models/get-master-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Members

> Source: [Members](src/resources/members.ts)

<details>
<summary><code>createMember(request?: Members.CreateMemberRequest, options?: RequestOptions): ApiPromise&lt;CreateMemberResponse, Members.CreateMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates an account with an Amazon Macie administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.createMember();
  // TODO: Handle 'response' of type CreateMemberResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.CreateMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.createMember().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMemberResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembersRequest](src/models/members-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.createMember(request)`

- **OnSuccess**: <code>[CreateMemberResponse](src/models/create-member-response.ts)</code>
- **OnError**: throws <code>[Members.CreateMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.createMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMemberResponse, Members.CreateMemberError&gt;</code>, with `result.value` of type <code>[CreateMemberResponse](src/models/create-member-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMember(request: Members.DeleteMemberRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.DeleteMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the association between an Amazon Macie administrator account and an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.deleteMember({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.DeleteMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.deleteMember({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.deleteMember(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.DeleteMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.deleteMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.DeleteMemberError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMember(request: Members.DisassociateMemberRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates an Amazon Macie administrator account from a member account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.disassociateMember({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.DisassociateMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.disassociateMember({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.disassociateMember(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.DisassociateMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.disassociateMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMember(request: Members.GetMemberRequest, options?: RequestOptions): ApiPromise&lt;GetMemberResponse, Members.GetMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an account that's associated with an Amazon Macie administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.getMember({ id: "some example string" });
  // TODO: Handle 'response' of type GetMemberResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.GetMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.getMember({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMemberResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.getMember(request)`

- **OnSuccess**: <code>[GetMemberResponse](src/models/get-member-response.ts)</code>
- **OnError**: throws <code>[Members.GetMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.getMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMemberResponse, Members.GetMemberError&gt;</code>, with `result.value` of type <code>[GetMemberResponse](src/models/get-member-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers(request?: Members.ListMembersRequest, options?: RequestOptions): ApiPromise&lt;ListMembersResponse, Members.ListMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the accounts that are associated with an Amazon Macie administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listMembers();
  // TODO: Handle 'response' of type ListMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.listMembers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |
| <code>onlyAssociated?</code> | <code>string</code> | Specifies which accounts to include in the response, based on the status of an account's relationship with the administrator account. By default, the response includes only current member accounts. To include all accounts, set this value to false. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listMembers(request)`

- **OnSuccess**: <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListMembersError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersResponse, Members.ListMembersError&gt;</code>, with `result.value` of type <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourceProfiles

> Source: [ResourceProfiles](src/resources/resource-profiles.ts)

<details>
<summary><code>getResourceProfile(request: ResourceProfiles.GetResourceProfileRequest, options?: RequestOptions): ApiPromise&lt;GetResourceProfileResponse, ResourceProfiles.GetResourceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceProfiles.getResourceProfile({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type GetResourceProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type ResourceProfiles.GetResourceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceProfiles
  .getResourceProfile({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourceProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceProfiles.getResourceProfile(request)`

- **OnSuccess**: <code>[GetResourceProfileResponse](src/models/get-resource-profile-response.ts)</code>
- **OnError**: throws <code>[ResourceProfiles.GetResourceProfileError](src/resources/resource-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceProfiles.getResourceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourceProfileResponse, ResourceProfiles.GetResourceProfileError&gt;</code>, with `result.value` of type <code>[GetResourceProfileResponse](src/models/get-resource-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceProfileArtifacts(request: ResourceProfiles.ListResourceProfileArtifactsRequest, options?: RequestOptions): ApiPromise&lt;ListResourceProfileArtifactsResponse, ResourceProfiles.ListResourceProfileArtifactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about objects that Amazon Macie selected from an S3 bucket for automated sensitive data discovery.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceProfiles.listResourceProfileArtifacts({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type ListResourceProfileArtifactsResponse
} catch (err) {
  // TODO: Handle 'err' of type ResourceProfiles.ListResourceProfileArtifactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceProfiles
  .listResourceProfileArtifacts({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResourceProfileArtifactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceProfiles.listResourceProfileArtifacts(request)`

- **OnSuccess**: <code>[ListResourceProfileArtifactsResponse](src/models/list-resource-profile-artifacts-response.ts)</code>
- **OnError**: throws <code>[ResourceProfiles.ListResourceProfileArtifactsError](src/resources/resource-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceProfiles.listResourceProfileArtifacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResourceProfileArtifactsResponse, ResourceProfiles.ListResourceProfileArtifactsError&gt;</code>, with `result.value` of type <code>[ListResourceProfileArtifactsResponse](src/models/list-resource-profile-artifacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceProfileDetections(request: ResourceProfiles.ListResourceProfileDetectionsRequest, options?: RequestOptions): ApiPromise&lt;ListResourceProfileDetectionsResponse, ResourceProfiles.ListResourceProfileDetectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the types and amount of sensitive data that Amazon Macie found in an S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceProfiles.listResourceProfileDetections({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type ListResourceProfileDetectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ResourceProfiles.ListResourceProfileDetectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceProfiles
  .listResourceProfileDetections({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResourceProfileDetectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceProfiles.listResourceProfileDetections(request)`

- **OnSuccess**: <code>[ListResourceProfileDetectionsResponse](src/models/list-resource-profile-detections-response.ts)</code>
- **OnError**: throws <code>[ResourceProfiles.ListResourceProfileDetectionsError](src/resources/resource-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceProfiles.listResourceProfileDetections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResourceProfileDetectionsResponse, ResourceProfiles.ListResourceProfileDetectionsError&gt;</code>, with `result.value` of type <code>[ListResourceProfileDetectionsResponse](src/models/list-resource-profile-detections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateResourceProfile(request: ResourceProfiles.UpdateResourceProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ResourceProfiles.UpdateResourceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the sensitivity score for an S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceProfiles.updateResourceProfile({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ResourceProfiles.UpdateResourceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceProfiles
  .updateResourceProfile({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. |
| <code>body?</code> | <code>[ResourceProfilesRequest](src/models/resource-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceProfiles.updateResourceProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ResourceProfiles.UpdateResourceProfileError](src/resources/resource-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceProfiles.updateResourceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ResourceProfiles.UpdateResourceProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateResourceProfileDetections(request: ResourceProfiles.UpdateResourceProfileDetectionsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ResourceProfiles.UpdateResourceProfileDetectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the sensitivity scoring settings for an S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceProfiles.updateResourceProfileDetections({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ResourceProfiles.UpdateResourceProfileDetectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceProfiles
  .updateResourceProfileDetections({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. |
| <code>body?</code> | <code>[ResourceProfilesDetectionsRequest](src/models/resource-profiles-detections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceProfiles.updateResourceProfileDetections(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ResourceProfiles.UpdateResourceProfileDetectionsError](src/resources/resource-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceProfiles.updateResourceProfileDetections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ResourceProfiles.UpdateResourceProfileDetectionsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RevealConfigurationApi

> Source: [RevealConfigurationApi](src/resources/reveal-configuration-api.ts)

<details>
<summary><code>getRevealConfiguration(options?: RequestOptions): ApiPromise&lt;GetRevealConfigurationResponse, RevealConfigurationApi.GetRevealConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status and configuration settings for retrieving occurrences of sensitive data reported by findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revealConfigurationApi.getRevealConfiguration();
  // TODO: Handle 'response' of type GetRevealConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type RevealConfigurationApi.GetRevealConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revealConfigurationApi.getRevealConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRevealConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revealConfigurationApi.getRevealConfiguration()`

- **OnSuccess**: <code>[GetRevealConfigurationResponse](src/models/get-reveal-configuration-response.ts)</code>
- **OnError**: throws <code>[RevealConfigurationApi.GetRevealConfigurationError](src/resources/reveal-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revealConfigurationApi.getRevealConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRevealConfigurationResponse, RevealConfigurationApi.GetRevealConfigurationError&gt;</code>, with `result.value` of type <code>[GetRevealConfigurationResponse](src/models/get-reveal-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRevealConfiguration(request?: RevealConfigurationApi.UpdateRevealConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateRevealConfigurationResponse, RevealConfigurationApi.UpdateRevealConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status and configuration settings for retrieving occurrences of sensitive data reported by findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.revealConfigurationApi.updateRevealConfiguration();
  // TODO: Handle 'response' of type UpdateRevealConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type RevealConfigurationApi.UpdateRevealConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.revealConfigurationApi.updateRevealConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRevealConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RevealConfigurationRequest](src/models/reveal-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.revealConfigurationApi.updateRevealConfiguration(request)`

- **OnSuccess**: <code>[UpdateRevealConfigurationResponse](src/models/update-reveal-configuration-response.ts)</code>
- **OnError**: throws <code>[RevealConfigurationApi.UpdateRevealConfigurationError](src/resources/reveal-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.revealConfigurationApi.updateRevealConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRevealConfigurationResponse, RevealConfigurationApi.UpdateRevealConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateRevealConfigurationResponse](src/models/update-reveal-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the tags (keys and values) that are associated with an Amazon Macie resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates one or more tags (keys and values) that are associated with an Amazon Macie resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags (keys and values) from an Amazon Macie resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | One or more tags (keys) to remove from the resource. In an HTTP request to remove multiple tags, append the tagKeys parameter and argument for each tag to remove, separated by an ampersand (&amp;). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Templates

> Source: [Templates](src/resources/templates.ts)

<details>
<summary><code>getSensitivityInspectionTemplate(request: Templates.GetSensitivityInspectionTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetSensitivityInspectionTemplateResponse, Templates.GetSensitivityInspectionTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the settings for the sensitivity inspection template for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.getSensitivityInspectionTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type GetSensitivityInspectionTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Templates.GetSensitivityInspectionTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .getSensitivityInspectionTemplate({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSensitivityInspectionTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getSensitivityInspectionTemplate(request)`

- **OnSuccess**: <code>[GetSensitivityInspectionTemplateResponse](src/models/get-sensitivity-inspection-template-response.ts)</code>
- **OnError**: throws <code>[Templates.GetSensitivityInspectionTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.getSensitivityInspectionTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSensitivityInspectionTemplateResponse, Templates.GetSensitivityInspectionTemplateError&gt;</code>, with `result.value` of type <code>[GetSensitivityInspectionTemplateResponse](src/models/get-sensitivity-inspection-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSensitivityInspectionTemplates(request?: Templates.ListSensitivityInspectionTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListSensitivityInspectionTemplatesResponse, Templates.ListSensitivityInspectionTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a subset of information about the sensitivity inspection template for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listSensitivityInspectionTemplates();
  // TODO: Handle 'response' of type ListSensitivityInspectionTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Templates.ListSensitivityInspectionTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.listSensitivityInspectionTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSensitivityInspectionTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of items to include in each page of a paginated response. |
| <code>nextToken?</code> | <code>string</code> | The nextToken string that specifies which page of results to return in a paginated response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listSensitivityInspectionTemplates(request)`

- **OnSuccess**: <code>[ListSensitivityInspectionTemplatesResponse](src/models/list-sensitivity-inspection-templates-response.ts)</code>
- **OnError**: throws <code>[Templates.ListSensitivityInspectionTemplatesError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.listSensitivityInspectionTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSensitivityInspectionTemplatesResponse, Templates.ListSensitivityInspectionTemplatesError&gt;</code>, with `result.value` of type <code>[ListSensitivityInspectionTemplatesResponse](src/models/list-sensitivity-inspection-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSensitivityInspectionTemplate(request: Templates.UpdateSensitivityInspectionTemplateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Templates.UpdateSensitivityInspectionTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the settings for the sensitivity inspection template for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.updateSensitivityInspectionTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Templates.UpdateSensitivityInspectionTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .updateSensitivityInspectionTemplate({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the Amazon Macie resource that the request applies to. |
| <code>body?</code> | <code>[TemplatesSensitivityInspectionsRequest](src/models/templates-sensitivity-inspections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.updateSensitivityInspectionTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Templates.UpdateSensitivityInspectionTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.updateSensitivityInspectionTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Templates.UpdateSensitivityInspectionTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Usage

> Source: [Usage](src/resources/usage.ts)

<details>
<summary><code>getUsageStatistics(request?: Usage.GetUsageStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetUsageStatisticsResponse, Usage.GetUsageStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) quotas and aggregated usage data for one or more accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usage.getUsageStatistics();
  // TODO: Handle 'response' of type GetUsageStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Usage.GetUsageStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usage.getUsageStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUsageStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UsageStatisticsRequest](src/models/usage-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usage.getUsageStatistics(request)`

- **OnSuccess**: <code>[GetUsageStatisticsResponse](src/models/get-usage-statistics-response.ts)</code>
- **OnError**: throws <code>[Usage.GetUsageStatisticsError](src/resources/usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usage.getUsageStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUsageStatisticsResponse, Usage.GetUsageStatisticsError&gt;</code>, with `result.value` of type <code>[GetUsageStatisticsResponse](src/models/get-usage-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsageTotals(request?: Usage.GetUsageTotalsRequest, options?: RequestOptions): ApiPromise&lt;GetUsageTotalsResponse, Usage.GetUsageTotalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves (queries) aggregated usage data for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usage.getUsageTotals();
  // TODO: Handle 'response' of type GetUsageTotalsResponse
} catch (err) {
  // TODO: Handle 'err' of type Usage.GetUsageTotalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usage.getUsageTotals().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUsageTotalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>timeRange?</code> | <code>string</code> | The inclusive time period to retrieve the data for. Valid values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't specify a value for this parameter, Amazon Macie provides aggregated usage data for the preceding 30 days. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usage.getUsageTotals(request)`

- **OnSuccess**: <code>[GetUsageTotalsResponse](src/models/get-usage-totals-response.ts)</code>
- **OnError**: throws <code>[Usage.GetUsageTotalsError](src/resources/usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usage.getUsageTotals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUsageTotalsResponse, Usage.GetUsageTotalsError&gt;</code>, with `result.value` of type <code>[GetUsageTotalsResponse](src/models/get-usage-totals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMacieError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

