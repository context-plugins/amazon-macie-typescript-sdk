import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Admin } from "./resources/admin.js";
import { Administrator } from "./resources/administrator.js";
import { AllowLists } from "./resources/allow-lists.js";
import { AutomatedDiscovery } from "./resources/automated-discovery.js";
import { ClassificationExportConfigurationApi } from "./resources/classification-export-configuration-api.js";
import { ClassificationScopes } from "./resources/classification-scopes.js";
import { CustomDataIdentifiersApi } from "./resources/custom-data-identifiers-api.js";
import { DataSources } from "./resources/data-sources.js";
import { FindingsPublicationConfiguration } from "./resources/findings-publication-configuration.js";
import { Findings } from "./resources/findings.js";
import { Findingsfilters } from "./resources/findingsfilters.js";
import { Invitations } from "./resources/invitations.js";
import { Jobs } from "./resources/jobs.js";
import { Macie } from "./resources/macie.js";
import { ManagedDataIdentifiers } from "./resources/managed-data-identifiers.js";
import { Master } from "./resources/master.js";
import { Members } from "./resources/members.js";
import { ResourceProfiles } from "./resources/resource-profiles.js";
import { RevealConfigurationApi } from "./resources/reveal-configuration-api.js";
import { Tags } from "./resources/tags.js";
import { Templates } from "./resources/templates.js";
import { Usage } from "./resources/usage.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Macie 2. 5 operation(s).
 */
export class AmazonMacieClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #admin?: Admin;
  #administrator?: Administrator;
  #allowLists?: AllowLists;
  #automatedDiscovery?: AutomatedDiscovery;
  #classificationExportConfigurationApi?: ClassificationExportConfigurationApi;
  #classificationScopes?: ClassificationScopes;
  #customDataIdentifiersApi?: CustomDataIdentifiersApi;
  #dataSources?: DataSources;
  #findings?: Findings;
  #findingsPublicationConfiguration?: FindingsPublicationConfiguration;
  #findingsfilters?: Findingsfilters;
  #invitations?: Invitations;
  #jobs?: Jobs;
  #macie?: Macie;
  #managedDataIdentifiers?: ManagedDataIdentifiers;
  #master?: Master;
  #members?: Members;
  #resourceProfiles?: ResourceProfiles;
  #revealConfigurationApi?: RevealConfigurationApi;
  #tags?: Tags;
  #templates?: Templates;
  #usage?: Usage;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_MACIE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonMacieClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get admin(): Admin {
    return (this.#admin ??= new Admin(this.#rawClient, this.#servers, this.#auth));
  }

  get administrator(): Administrator {
    return (this.#administrator ??= new Administrator(this.#rawClient, this.#servers, this.#auth));
  }

  get allowLists(): AllowLists {
    return (this.#allowLists ??= new AllowLists(this.#rawClient, this.#servers, this.#auth));
  }

  get automatedDiscovery(): AutomatedDiscovery {
    return (this.#automatedDiscovery ??= new AutomatedDiscovery(this.#rawClient, this.#servers, this.#auth));
  }

  get classificationExportConfigurationApi(): ClassificationExportConfigurationApi {
    return (this.#classificationExportConfigurationApi ??= new ClassificationExportConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get classificationScopes(): ClassificationScopes {
    return (this.#classificationScopes ??= new ClassificationScopes(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get customDataIdentifiersApi(): CustomDataIdentifiersApi {
    return (this.#customDataIdentifiersApi ??= new CustomDataIdentifiersApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataSources(): DataSources {
    return (this.#dataSources ??= new DataSources(this.#rawClient, this.#servers, this.#auth));
  }

  get findings(): Findings {
    return (this.#findings ??= new Findings(this.#rawClient, this.#servers, this.#auth));
  }

  get findingsPublicationConfiguration(): FindingsPublicationConfiguration {
    return (this.#findingsPublicationConfiguration ??= new FindingsPublicationConfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get findingsfilters(): Findingsfilters {
    return (this.#findingsfilters ??= new Findingsfilters(this.#rawClient, this.#servers, this.#auth));
  }

  get invitations(): Invitations {
    return (this.#invitations ??= new Invitations(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get macie(): Macie {
    return (this.#macie ??= new Macie(this.#rawClient, this.#servers, this.#auth));
  }

  get managedDataIdentifiers(): ManagedDataIdentifiers {
    return (this.#managedDataIdentifiers ??= new ManagedDataIdentifiers(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get master(): Master {
    return (this.#master ??= new Master(this.#rawClient, this.#servers, this.#auth));
  }

  get members(): Members {
    return (this.#members ??= new Members(this.#rawClient, this.#servers, this.#auth));
  }

  get resourceProfiles(): ResourceProfiles {
    return (this.#resourceProfiles ??= new ResourceProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get revealConfigurationApi(): RevealConfigurationApi {
    return (this.#revealConfigurationApi ??= new RevealConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get templates(): Templates {
    return (this.#templates ??= new Templates(this.#rawClient, this.#servers, this.#auth));
  }

  get usage(): Usage {
    return (this.#usage ??= new Usage(this.#rawClient, this.#servers, this.#auth));
  }
}
