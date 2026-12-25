using HospitalityOS.Adapters.Anthropic;
using HospitalityOS.Adapters.Azure;
using HospitalityOS.Adapters.AzureOpenAI;
using HospitalityOS.Adapters.Local;
using HospitalityOS.Ai;
using HospitalityOS.Ai.Tracing;
using HospitalityOS.Api.Access;
using HospitalityOS.Api.Ai;
using HospitalityOS.Api.Amenities;
using HospitalityOS.Api.Authentication;
using HospitalityOS.Api.Capabilities;
using HospitalityOS.Api.Content;
using HospitalityOS.Api.Conversations;
using HospitalityOS.Api.Demo;
using HospitalityOS.Api.Eventing;
using HospitalityOS.Api.Events;
using HospitalityOS.Api.Execution;
using HospitalityOS.Api.Hours;
using HospitalityOS.Api.Http;
using HospitalityOS.Api.Integrations;
using HospitalityOS.Api.Menus;
using HospitalityOS.Api.Organizations;
using HospitalityOS.Api.Persistence;
using HospitalityOS.Api.Policies;
using HospitalityOS.Api.Properties;
using HospitalityOS.Api.Realtime;
using HospitalityOS.Api.Restaurants;
using HospitalityOS.Api.Seeding;
using HospitalityOS.Api.ServiceRequests;
using HospitalityOS.Api.Services;
using HospitalityOS.Api.Spaces;
using HospitalityOS.Api.Staff;
using HospitalityOS.Api.Stays;
using HospitalityOS.Api.Telemetry;
using HospitalityOS.Api.Work;
using HospitalityOS.Application;
using HospitalityOS.Bindings;
using HospitalityOS.Capabilities;
using HospitalityOS.Capabilities.Retrieval;
using HospitalityOS.Contracts.Serialization;
using HospitalityOS.Eventing;
using HospitalityOS.IntegrationRuntime;
using HospitalityOS.Integrations.Mock;
using HospitalityOS.Integrations.Native;
using HospitalityOS.Ports.Eventing;
using HospitalityOS.Ports.Ids;
using HospitalityOS.Ports.Scheduling;
using HospitalityOS.Ports.Search;
using HospitalityOS.Ports.Secrets;
using HospitalityOS.Ports.Security;
using HospitalityOS.Ports.Storage;
using HospitalityOS.Ports.Tenancy;
using HospitalityOS.Workflows;
using HospitalityOS.Workflows.Routing;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

// P15: wiring errors (missing registrations, singletons capturing scoped services) fail at startup in
// every environment, not only Development.
builder.Host.UseDefaultServiceProvider(options =>
{
    options.ValidateOnBuild = true;
    options.ValidateScopes = true;
});

// A fixed starting time for demos and browser tests (Development only).
builder.Services.AddDemoClock(builder.Configuration, builder.Environment);
builder.Services.AddBindings(builder.Configuration);
builder.Services.AddLocalAdapters();
builder.Services.AddAnthropicAdapters();
builder.Services.AddAzureOpenAIAdapters();
builder.Services.AddAzureAdapters();
builder.Services.AddPortBinding<IIdGenerator>();
builder.Services.AddPortBinding<IEventTransport>();
builder.Services.AddPortBinding<IScheduler>();
builder.Services.AddPortBinding<ISearchIndex>();
builder.Services.AddPortBinding<IVectorStore>();
builder.Services.AddPortBinding<IBlobStore>();
builder.Services.AddPortBinding<ISecretStore>();
builder.Services.AddPortBinding<ISigningKey>();
// Inference tasks are declared by the modules that run them (from G4 on) and routed by the Inference section.
builder.Services.AddInference(builder.Configuration);
builder.Services.AddConfiguredPersistence(builder.Configuration);

// Traces, metrics, and logs, sent where Telemetry:Exporter says (none locally unless asked).
builder.Services.AddConfiguredTelemetry(builder.Configuration);
// The tenant is set per scope: from the caller's token for requests, from the envelope when handling events.
builder.Services.AddScoped<TenantContext>();
builder.Services.AddScoped<ICurrentTenant>(services => services.GetRequiredService<TenantContext>());
builder.Services.AddEventing(builder.Configuration);
builder.Services.AddApplication();
builder.Services.AddCapabilities().AddBuiltInCapabilities();
builder.Services.Configure<ContentSearchOptions>(builder.Configuration.GetSection(ContentSearchOptions.SectionName));
builder.Services.AddAi().AddContentIndexing();
builder.Services.Configure<AITraceRedactionOptions>(builder.Configuration.GetSection(AITraceRedactionOptions.SectionName));
// The autonomous controllers: the concierge answers guest messages (Inference:Tasks:concierge.answer picks its model).
builder.Services.AddWorkflows();
builder.Services.Configure<HumanActionRoutingOptions>(builder.Configuration.GetSection(HumanActionRoutingOptions.SectionName));
// Providers available to every property; each property's integration configuration selects one per connector.
builder.Services.AddIntegrationRuntime();
builder.Services.AddMockIntegrations();
builder.Services.AddNativeIntegrations();
// The Aurora Grand reference property, when Seed:AuroraGrand:Enabled (the local launch profile sets it).
builder.Services.AddConfiguredSeeding(builder.Configuration);
builder.Services.ConfigureHttpJsonOptions(options => ContractJson.Configure(options.SerializerOptions));
// Requests that cannot be read are thrown to the exception handler, which answers with a coded problem.
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = true);
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<MalformedRequestHandler>();
builder.Services.AddHealthChecks().AddBindingHealthChecks().AddInferenceHealthChecks();
builder.Services.AddCallerAuthentication();
builder.Services.AddApiDescription();
builder.Services.AddDevTokens(builder.Configuration, builder.Environment);
builder.Services.Configure<GuestLinkOptions>(builder.Configuration.GetSection(GuestLinkOptions.SectionName));
builder.Services.AddStaffWork();
builder.Services.AddHotelGuide();
builder.Services.AddGuestRequests();
builder.Services.AddPropertyIntegrations();
builder.Services.AddRealtime(builder.Configuration);

WebApplication app = builder.Build();

// The deployment's migration step: apply the schema, seed where asked, and exit without serving.
if (MigrationMode.Requested(args))
{
    await MigrationMode.RunAsync(app.Services, CancellationToken.None);
    return;
}

app.UseExceptionHandler();
app.UseMiddleware<CorrelationMiddleware>();
app.UseAuthentication();
app.UseMiddleware<CallerContextMiddleware>();
app.UseAuthorization();
app.MapHealthChecks("/health");

// The contract the frontends' client is generated from (J1).
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapCapabilityEndpoints();
app.MapOrganizationEndpoints();
app.MapPropertyEndpoints();
app.MapSpaceEndpoints();
app.MapAmenityEndpoints();
app.MapOperatingHoursEndpoints();
app.MapPolicyEndpoints();
app.MapContentEndpoints();
app.MapRestaurantEndpoints();
app.MapMenuEndpoints();
app.MapPropertyEventEndpoints();
app.MapServiceEndpoints();
app.MapStaffEndpoints();
app.MapAccessEndpoints();
app.MapStayEndpoints();
app.MapAITraceEndpoints();
app.MapFailedEventEndpoints();
app.MapConversationEndpoints();
app.MapGuestRequestEndpoints();
app.MapGuestStayEndpoints();
app.MapIntegrationEndpoints();
app.MapWorkEndpoints();
app.MapRealtime();
app.MapDevTokenEndpoints();

app.Run();

/// <summary>
/// Entry point marker so integration tests can host the API via <c>WebApplicationFactory&lt;Program&gt;</c>.
/// </summary>
public partial class Program
{
}
