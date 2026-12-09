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
  batchGetCustomDataIdentifiersResponseSchema,
  type BatchGetCustomDataIdentifiersResponse,
} from "../models/batch-get-custom-data-identifiers-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCustomDataIdentifierResponseSchema,
  type CreateCustomDataIdentifierResponse,
} from "../models/create-custom-data-identifier-response.js";
import {
  customDataIdentifiersGetRequestSchema,
  type CustomDataIdentifiersGetRequest,
} from "../models/custom-data-identifiers-get-request.js";
import {
  customDataIdentifiersListRequestSchema,
  type CustomDataIdentifiersListRequest,
} from "../models/custom-data-identifiers-list-request.js";
import {
  customDataIdentifiersRequestSchema,
  type CustomDataIdentifiersRequest,
} from "../models/custom-data-identifiers-request.js";
import {
  customDataIdentifiersTestRequestSchema,
  type CustomDataIdentifiersTestRequest,
} from "../models/custom-data-identifiers-test-request.js";
import {
  getCustomDataIdentifierResponseSchema,
  type GetCustomDataIdentifierResponse,
} from "../models/get-custom-data-identifier-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCustomDataIdentifiersResponseSchema,
  type ListCustomDataIdentifiersResponse,
} from "../models/list-custom-data-identifiers-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  testCustomDataIdentifierResponseSchema,
  type TestCustomDataIdentifierResponse,
} from "../models/test-custom-data-identifier-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class CustomDataIdentifiersApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Custom Data Identifiers
   *
   * @remarks
   * Retrieves information about one or more custom data identifiers.
   *
   * @returns Success
   *
   * @throws {@link CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetCustomDataIdentifiers(
    request: CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetCustomDataIdentifiersResponse,
    CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-data-identifiers/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDataIdentifiersGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetCustomDataIdentifiersResponseSchema },
        errorFactory: CustomDataIdentifiersApi.BatchGetCustomDataIdentifiersError,
      },
      options,
    );
  }

  /**
   * Create Custom Data Identifier
   *
   * @remarks
   * Creates and defines the criteria and other settings for a custom data identifier.
   *
   * @returns Success
   *
   * @throws {@link CustomDataIdentifiersApi.CreateCustomDataIdentifierError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomDataIdentifier(
    request: CustomDataIdentifiersApi.CreateCustomDataIdentifierRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateCustomDataIdentifierResponse,
    CustomDataIdentifiersApi.CreateCustomDataIdentifierError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-data-identifiers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDataIdentifiersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCustomDataIdentifierResponseSchema },
        errorFactory: CustomDataIdentifiersApi.CreateCustomDataIdentifierError,
      },
      options,
    );
  }

  /**
   * Delete Custom Data Identifier
   *
   * @remarks
   * Soft deletes a custom data identifier.
   *
   * @returns Success
   *
   * @throws {@link CustomDataIdentifiersApi.DeleteCustomDataIdentifierError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomDataIdentifier(
    request: CustomDataIdentifiersApi.DeleteCustomDataIdentifierRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataIdentifiersApi.DeleteCustomDataIdentifierError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/custom-data-identifiers/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataIdentifiersApi.DeleteCustomDataIdentifierError,
      },
      options,
    );
  }

  /**
   * Get Custom Data Identifier
   *
   * @remarks
   * Retrieves the criteria and other settings for a custom data identifier.
   *
   * @returns Success
   *
   * @throws {@link CustomDataIdentifiersApi.GetCustomDataIdentifierError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomDataIdentifier(
    request: CustomDataIdentifiersApi.GetCustomDataIdentifierRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCustomDataIdentifierResponse, CustomDataIdentifiersApi.GetCustomDataIdentifierError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-data-identifiers/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomDataIdentifierResponseSchema },
        errorFactory: CustomDataIdentifiersApi.GetCustomDataIdentifierError,
      },
      options,
    );
  }

  /**
   * List Custom Data Identifiers
   *
   * @remarks
   * Retrieves a subset of information about the custom data identifiers for an account.
   *
   * @returns Success
   *
   * @throws {@link CustomDataIdentifiersApi.ListCustomDataIdentifiersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomDataIdentifiers(
    request: CustomDataIdentifiersApi.ListCustomDataIdentifiersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomDataIdentifiersResponse, CustomDataIdentifiersApi.ListCustomDataIdentifiersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-data-identifiers/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDataIdentifiersListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCustomDataIdentifiersResponseSchema },
        errorFactory: CustomDataIdentifiersApi.ListCustomDataIdentifiersError,
      },
      options,
    );
  }

  /**
   * Test Custom Data Identifier
   *
   * @remarks
   * Tests criteria for a custom data identifier.
   *
   * @returns Success
   *
   * @throws {@link CustomDataIdentifiersApi.TestCustomDataIdentifierError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testCustomDataIdentifier(
    request: CustomDataIdentifiersApi.TestCustomDataIdentifierRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TestCustomDataIdentifierResponse, CustomDataIdentifiersApi.TestCustomDataIdentifierError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-data-identifiers/test"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDataIdentifiersTestRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: testCustomDataIdentifierResponseSchema },
        errorFactory: CustomDataIdentifiersApi.TestCustomDataIdentifierError,
      },
      options,
    );
  }
}

export namespace CustomDataIdentifiersApi {
  export type BatchGetCustomDataIdentifiersRequest = {
    body?: CustomDataIdentifiersGetRequest;
  };

  export class BatchGetCustomDataIdentifiersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCustomDataIdentifiersError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateCustomDataIdentifierRequest = {
    body?: CustomDataIdentifiersRequest;
  };

  export class CreateCustomDataIdentifierError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomDataIdentifierError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteCustomDataIdentifierRequest = {
    /** The unique identifier for the Amazon Macie resource that the request applies to. */
    id: string;
  };

  export class DeleteCustomDataIdentifierError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomDataIdentifierError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCustomDataIdentifierRequest = {
    /** The unique identifier for the Amazon Macie resource that the request applies to. */
    id: string;
  };

  export class GetCustomDataIdentifierError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomDataIdentifierError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCustomDataIdentifiersRequest = {
    body?: CustomDataIdentifiersListRequest;
  };

  export class ListCustomDataIdentifiersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomDataIdentifiersError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type TestCustomDataIdentifierRequest = {
    body?: CustomDataIdentifiersTestRequest;
  };

  export class TestCustomDataIdentifierError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestCustomDataIdentifierError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
