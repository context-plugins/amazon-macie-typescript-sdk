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
  classificationExportConfigurationRequestSchema,
  type ClassificationExportConfigurationRequest,
} from "../models/classification-export-configuration-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getClassificationExportConfigurationResponseSchema,
  type GetClassificationExportConfigurationResponse,
} from "../models/get-classification-export-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  putClassificationExportConfigurationResponseSchema,
  type PutClassificationExportConfigurationResponse,
} from "../models/put-classification-export-configuration-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ClassificationExportConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Classification Export Configuration
   *
   * @remarks
   * Retrieves the configuration settings for storing data classification results.
   *
   * @returns Success
   *
   * @throws {@link ClassificationExportConfigurationApi.GetClassificationExportConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClassificationExportConfiguration(
    options?: RequestOptions,
  ): ApiPromise<
    GetClassificationExportConfigurationResponse,
    ClassificationExportConfigurationApi.GetClassificationExportConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/classification-export-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getClassificationExportConfigurationResponseSchema },
        errorFactory: ClassificationExportConfigurationApi.GetClassificationExportConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Classification Export Configuration
   *
   * @remarks
   * Adds or updates the configuration settings for storing data classification results.
   *
   * @returns Success
   *
   * @throws {@link ClassificationExportConfigurationApi.PutClassificationExportConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putClassificationExportConfiguration(
    request: ClassificationExportConfigurationApi.PutClassificationExportConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    PutClassificationExportConfigurationResponse,
    ClassificationExportConfigurationApi.PutClassificationExportConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/classification-export-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => classificationExportConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putClassificationExportConfigurationResponseSchema },
        errorFactory: ClassificationExportConfigurationApi.PutClassificationExportConfigurationError,
      },
      options,
    );
  }
}

export namespace ClassificationExportConfigurationApi {
  export class GetClassificationExportConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClassificationExportConfigurationError> = [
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

  export type PutClassificationExportConfigurationRequest = {
    body?: ClassificationExportConfigurationRequest;
  };

  export class PutClassificationExportConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutClassificationExportConfigurationError> = [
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
