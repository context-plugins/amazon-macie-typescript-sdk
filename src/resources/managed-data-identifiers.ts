import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  listManagedDataIdentifiersResponseSchema,
  type ListManagedDataIdentifiersResponse,
} from "../models/list-managed-data-identifiers-response.js";
import {
  managedDataIdentifiersListRequestSchema,
  type ManagedDataIdentifiersListRequest,
} from "../models/managed-data-identifiers-list-request.js";
import type { Servers } from "../servers.js";

export class ManagedDataIdentifiers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Managed Data Identifiers
   *
   * @remarks
   * Retrieves information about all the managed data identifiers that Amazon Macie currently
   * provides.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listManagedDataIdentifiers(
    request: ManagedDataIdentifiers.ListManagedDataIdentifiersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListManagedDataIdentifiersResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/managed-data-identifiers/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => managedDataIdentifiersListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listManagedDataIdentifiersResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ManagedDataIdentifiers {
  export type ListManagedDataIdentifiersRequest = {
    body?: ManagedDataIdentifiersListRequest;
  };
}
