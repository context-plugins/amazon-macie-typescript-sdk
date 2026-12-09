import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  automatedDiscoveryAccountsRequestSchema,
  type AutomatedDiscoveryAccountsRequest,
} from "../models/automated-discovery-accounts-request.js";
import {
  automatedDiscoveryConfigurationRequestSchema,
  type AutomatedDiscoveryConfigurationRequest,
} from "../models/automated-discovery-configuration-request.js";
import {
  batchUpdateAutomatedDiscoveryAccountsResponseSchema,
  type BatchUpdateAutomatedDiscoveryAccountsResponse,
} from "../models/batch-update-automated-discovery-accounts-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getAutomatedDiscoveryConfigurationResponseSchema,
  type GetAutomatedDiscoveryConfigurationResponse,
} from "../models/get-automated-discovery-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAutomatedDiscoveryAccountsResponseSchema,
  type ListAutomatedDiscoveryAccountsResponse,
} from "../models/list-automated-discovery-accounts-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AutomatedDiscovery {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Update Automated Discovery Accounts
   *
   * @remarks
   * Changes the status of automated sensitive data discovery for one or more accounts.
   *
   * @returns Success
   *
   * @throws {@link AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchUpdateAutomatedDiscoveryAccounts(
    request: AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchUpdateAutomatedDiscoveryAccountsResponse,
    AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/automated-discovery/accounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedDiscoveryAccountsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateAutomatedDiscoveryAccountsResponseSchema },
        errorFactory: AutomatedDiscovery.BatchUpdateAutomatedDiscoveryAccountsError,
      },
      options,
    );
  }

  /**
   * Get Automated Discovery Configuration
   *
   * @remarks
   * Retrieves the configuration settings and status of automated sensitive data discovery for an
   * organization or standalone account.
   *
   * @returns Success
   *
   * @throws {@link AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedDiscoveryConfiguration(
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedDiscoveryConfigurationResponse,
    AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/automated-discovery/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedDiscoveryConfigurationResponseSchema },
        errorFactory: AutomatedDiscovery.GetAutomatedDiscoveryConfigurationError,
      },
      options,
    );
  }

  /**
   * List Automated Discovery Accounts
   *
   * @remarks
   * Retrieves the status of automated sensitive data discovery for one or more accounts.
   *
   * @returns Success
   *
   * @throws {@link AutomatedDiscovery.ListAutomatedDiscoveryAccountsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAutomatedDiscoveryAccounts(
    request: AutomatedDiscovery.ListAutomatedDiscoveryAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListAutomatedDiscoveryAccountsResponse,
    AutomatedDiscovery.ListAutomatedDiscoveryAccountsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/automated-discovery/accounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "accountIds", value: request.accountIds, schema: s.optional(s.array(s.string())) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAutomatedDiscoveryAccountsResponseSchema },
        errorFactory: AutomatedDiscovery.ListAutomatedDiscoveryAccountsError,
      },
      options,
    );
  }

  /**
   * Update Automated Discovery Configuration
   *
   * @remarks
   * Changes the configuration settings and status of automated sensitive data discovery for an
   * organization or standalone account.
   *
   * @returns Success
   *
   * @throws {@link AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAutomatedDiscoveryConfiguration(
    request: AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/automated-discovery/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedDiscoveryConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AutomatedDiscovery.UpdateAutomatedDiscoveryConfigurationError,
      },
      options,
    );
  }
}

export namespace AutomatedDiscovery {
  export type BatchUpdateAutomatedDiscoveryAccountsRequest = {
    body?: AutomatedDiscoveryAccountsRequest;
  };

  export class BatchUpdateAutomatedDiscoveryAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateAutomatedDiscoveryAccountsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export class GetAutomatedDiscoveryConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedDiscoveryConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAutomatedDiscoveryAccountsRequest = {
    /**
     * The Amazon Web Services account ID for each account, for as many as 50 accounts. To retrieve
     * the status for multiple accounts, append the accountIds parameter and argument for each
     * account, separated by an ampersand (&amp;). To retrieve the status for all the accounts in an
     * organization, omit this parameter.
     */
    accountIds?: string[];
    /** The maximum number of items to include in each page of a paginated response. */
    maxResults?: number;
    /**
     * The nextToken string that specifies which page of results to return in a paginated response.
     */
    nextToken?: string;
  };

  export class ListAutomatedDiscoveryAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomatedDiscoveryAccountsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAutomatedDiscoveryConfigurationRequest = {
    body?: AutomatedDiscoveryConfigurationRequest;
  };

  export class UpdateAutomatedDiscoveryConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAutomatedDiscoveryConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
