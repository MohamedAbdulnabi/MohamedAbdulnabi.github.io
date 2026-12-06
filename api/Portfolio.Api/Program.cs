using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;
using Portfolio.Api;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<ContactOptions>(builder.Configuration.GetSection("Contact"));
builder.Services.AddSingleton<IContactSink, FileContactSink>();
builder.Services.AddSingleton(TimeProvider.System);

// Contact messages are tiny. A small cap stops anyone from posting megabytes.
builder.WebHost.ConfigureKestrel(options => options.Limits.MaxRequestBodySize = 16 * 1024);

var contact = builder.Configuration.GetSection("Contact").Get<ContactOptions>() ?? new ContactOptions();

builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
{
    if (contact.AllowedOrigins.Length > 0)
    {
        policy.WithOrigins(contact.AllowedOrigins).WithHeaders("Content-Type").WithMethods("POST");
    }
}));

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("contact", http => RateLimitPartition.GetFixedWindowLimiter(
        http.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = contact.PermitLimitPerMinute,
            Window = TimeSpan.FromMinutes(1),
            QueueLimit = 0,
        }));
});

var app = builder.Build();

app.UseCors();
app.UseRateLimiter();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));

app.MapPost("/api/contact", async (
    ContactRequest request,
    IContactSink sink,
    TimeProvider time,
    CancellationToken cancellationToken) =>
{
    // Bots fill every field. A filled honeypot is answered like a success and then dropped.
    if (!string.IsNullOrWhiteSpace(request.Website))
    {
        return Results.Accepted();
    }

    var errors = ContactValidator.Validate(request);
    if (errors.Count > 0)
    {
        return Results.ValidationProblem(errors);
    }

    await sink.SaveAsync(
        new ContactMessage(time.GetUtcNow(), request.Name!.Trim(), request.Email!.Trim(), request.Message!.Trim()),
        cancellationToken);

    return Results.Accepted();
}).RequireRateLimiting("contact");

app.Run();

public partial class Program;
