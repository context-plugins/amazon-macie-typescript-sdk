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
  getResourceProfileResponseSchema,
  type GetResourceProfileResponse,
} from "../models/get-resource-profile-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listResourceProfileArtifactsResponseSchema,
  type ListResourceProfileArtifactsResponse,
} from "../models/list-resource-profile-artifacts-response.js";
import {
  listResourceProfileDetectionsResponseSchema,
  type ListResourceProfileDetectionsResponse,
} from "../models/list-resource-profile-detections-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resourceProfilesDetectionsRequestSchema,
  type ResourceProfilesDetectionsRequest,
} from "../models/resource-profiles-detections-request.js";
import {
  resourceProfilesRequestSchema,
  type ResourceProfilesRequest,
} from "../models/resource-profiles-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ResourceProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Resource Profile
   *
   * @remarks
   * Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3
   * bucket.
   *
   * @returns Success
   *
   * @throws {@link ResourceProfiles.GetResourceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceProfile(
    request: ResourceProfiles.GetResourceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourceProfileResponse, ResourceProfiles.GetResourceProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/resource-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourceProfileResponseSchema },
        errorFactory: ResourceProfiles.GetResourceProfileError,
      },
      options,
    );
  }

  /**
   * List Resource Profile Artifacts
   *
   * @remarks
   * Retrieves information about objects that Amazon Macie selected from an S3 bucket for automated
   * sensitive data discovery.
   *
   * @returns Success
   *
   * @throws {@link ResourceProfiles.ListResourceProfileArtifactsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listResourceProfileArtifacts(
    request: ResourceProfiles.ListResourceProfileArtifactsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListResourceProfileArtifactsResponse, ResourceProfiles.ListResourceProfileArtifactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/resource-profiles/artifacts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "resourceArn", value: request.resourceArn, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listResourceProfileArtifactsResponseSchema },
        errorFactory: ResourceProfiles.ListResourceProfileArtifactsError,
      },
      options,
    );
  }

  /**
   * List Resource Profile Detections
   *
   * @remarks
   * Retrieves information about the types and amount of sensitive data that Amazon Macie found in
   * an S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link ResourceProfiles.ListResourceProfileDetectionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listResourceProfileDetections(
    request: ResourceProfiles.ListResourceProfileDetectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListResourceProfileDetectionsResponse, ResourceProfiles.ListResourceProfileDetectionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/resource-profiles/detections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "resourceArn", value: request.resourceArn, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listResourceProfileDetectionsResponseSchema },
        errorFactory: ResourceProfiles.ListResourceProfileDetectionsError,
      },
      options,
    );
  }

  /**
   * Update Resource Profile
   *
   * @remarks
   * Updates the sensitivity score for an S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link ResourceProfiles.UpdateResourceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateResourceProfile(
    request: ResourceProfiles.UpdateResourceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ResourceProfiles.UpdateResourceProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/resource-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ResourceProfiles.UpdateResourceProfileError,
      },
      options,
    );
  }

  /**
   * Update Resource Profile Detections
   *
   * @remarks
   * Updates the sensitivity scoring settings for an S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link ResourceProfiles.UpdateResourceProfileDetectionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMacieError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateResourceProfileDetections(
    request: ResourceProfiles.UpdateResourceProfileDetectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ResourceProfiles.UpdateResourceProfileDetectionsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/resource-profiles/detections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceProfilesDetectionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ResourceProfiles.UpdateResourceProfileDetectionsError,
      },
      options,
    );
  }
}

export namespace ResourceProfiles {
  export type GetResourceProfileRequest = {
    /** The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. */
    resourceArn: string;
  };

  export class GetResourceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceProfileError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListResourceProfileArtifactsRequest = {
    /** The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. */
    resourceArn: string;
    /**
     * The nextToken string that specifies which page of results to return in a paginated response.
     */
    nextToken?: string;
  };

  export class ListResourceProfileArtifactsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceProfileArtifactsError> = [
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

  export type ListResourceProfileDetectionsRequest = {
    /** The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. */
    resourceArn: string;
    /** The maximum number of items to include in each page of a paginated response. */
    maxResults?: number;
    /**
     * The nextToken string that specifies which page of results to return in a paginated response.
     */
    nextToken?: string;
  };

  export class ListResourceProfileDetectionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceProfileDetectionsError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateResourceProfileRequest = {
    /** The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. */
    resourceArn: string;
    body?: ResourceProfilesRequest;
  };

  export class UpdateResourceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceProfileError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateResourceProfileDetectionsRequest = {
    /** The Amazon Resource Name (ARN) of the S3 bucket that the request applies to. */
    resourceArn: string;
    body?: ResourceProfilesDetectionsRequest;
  };

  export class UpdateResourceProfileDetectionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceProfileDetectionsError> = [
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
