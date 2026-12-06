using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Portfolio.Api;

namespace Portfolio.Api.Tests;

public sealed class MemorySink : IContactSink
{
    public List<ContactMessage> Messages { get; } = [];

    public Task SaveAsync(ContactMessage message, CancellationToken cancellationToken)
    {
        Messages.Add(message);
        return Task.CompletedTask;
    }
}

public class ContactApiTests
{
    private static (HttpClient Client, MemorySink Sink) Create(int permitLimit = 100, params string[] origins)
    {
        var sink = new MemorySink();
        var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
        {
            // UseSetting reaches the host configuration before Program.cs reads it.
            builder.UseSetting("Contact:PermitLimitPerMinute", permitLimit.ToString());
            for (var i = 0; i < origins.Length; i++)
            {
                builder.UseSetting($"Contact:AllowedOrigins:{i}", origins[i]);
            }

            builder.ConfigureServices(services =>
            {
                services.RemoveAll<IContactSink>();
                services.AddSingleton<IContactSink>(sink);
            });
        });

        return (factory.CreateClient(), sink);
    }

    private static object Valid(string? website = null) => new
    {
        name = "  Sara  ",
        email = "sara@example.com",
        message = "Hello, I would like to talk about a project.",
        website,
    };

    [Fact]
    public async Task Health_endpoint_answers_ok()
    {
        var (client, _) = Create();

        var response = await client.GetAsync("/api/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task A_valid_message_is_accepted_trimmed_and_stored_once()
    {
        var (client, sink) = Create();

        var response = await client.PostAsJsonAsync("/api/contact", Valid());

        Assert.Equal(HttpStatusCode.Accepted, response.StatusCode);
        var saved = Assert.Single(sink.Messages);
        Assert.Equal("Sara", saved.Name);
        Assert.Equal("sara@example.com", saved.Email);
        Assert.True(saved.ReceivedAt > DateTimeOffset.UtcNow.AddMinutes(-1));
    }

    [Theory]
    [InlineData("", "sara@example.com", "Hello, I would like to talk.", "name")]
    [InlineData("S", "sara@example.com", "Hello, I would like to talk.", "name")]
    [InlineData("Sara", "not-an-email", "Hello, I would like to talk.", "email")]
    [InlineData("Sara", "Evil <a@b.com>", "Hello, I would like to talk.", "email")]
    [InlineData("Sara", "sara@example", "Hello, I would like to talk.", "email")]
    [InlineData("Sara", "sara@example.com", "short", "message")]
    public async Task Invalid_input_is_rejected_with_the_field_name_and_nothing_is_stored(string name, string email, string message, string field)
    {
        var (client, sink) = Create();

        var response = await client.PostAsJsonAsync("/api/contact", new { name, email, message });
        var body = await response.Content.ReadFromJsonAsync<JsonElement>();

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.True(body.GetProperty("errors").TryGetProperty(field, out _));
        Assert.Empty(sink.Messages);
    }

    [Fact]
    public async Task Over_long_messages_are_rejected()
    {
        var (client, sink) = Create();

        var response = await client.PostAsJsonAsync("/api/contact", new { name = "Sara", email = "sara@example.com", message = new string('x', 2001) });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Empty(sink.Messages);
    }

    [Fact]
    public async Task A_filled_honeypot_looks_like_success_but_stores_nothing()
    {
        var (client, sink) = Create();

        var response = await client.PostAsJsonAsync("/api/contact", Valid(website: "http://spam.example"));

        Assert.Equal(HttpStatusCode.Accepted, response.StatusCode);
        Assert.Empty(sink.Messages);
    }

    [Fact]
    public async Task Too_many_messages_from_one_client_get_429()
    {
        var (client, sink) = Create(permitLimit: 2);

        var first = await client.PostAsJsonAsync("/api/contact", Valid());
        var second = await client.PostAsJsonAsync("/api/contact", Valid());
        var third = await client.PostAsJsonAsync("/api/contact", Valid());

        Assert.Equal(HttpStatusCode.Accepted, first.StatusCode);
        Assert.Equal(HttpStatusCode.Accepted, second.StatusCode);
        Assert.Equal(HttpStatusCode.TooManyRequests, third.StatusCode);
        Assert.Equal(2, sink.Messages.Count);
    }

    [Fact]
    public async Task Cors_allows_only_the_configured_origin()
    {
        var (client, _) = Create(100, "https://site.example");

        using var allowed = new HttpRequestMessage(HttpMethod.Options, "/api/contact");
        allowed.Headers.Add("Origin", "https://site.example");
        allowed.Headers.Add("Access-Control-Request-Method", "POST");
        allowed.Headers.Add("Access-Control-Request-Headers", "content-type");

        using var blocked = new HttpRequestMessage(HttpMethod.Options, "/api/contact");
        blocked.Headers.Add("Origin", "https://evil.example");
        blocked.Headers.Add("Access-Control-Request-Method", "POST");

        var okResponse = await client.SendAsync(allowed);
        var badResponse = await client.SendAsync(blocked);

        Assert.Contains("https://site.example", okResponse.Headers.GetValues("Access-Control-Allow-Origin"));
        Assert.False(badResponse.Headers.Contains("Access-Control-Allow-Origin"));
    }
}

public class ContactValidatorTests
{
    [Fact]
    public void Trimmed_boundaries_are_respected()
    {
        var ok = ContactValidator.Validate(new ContactRequest("Al", "a@b.co", "1234567890", null));
        var bad = ContactValidator.Validate(new ContactRequest("  A  ", "a@b.co", "   123456789   ", null));

        Assert.Empty(ok);
        Assert.Contains("name", bad.Keys);
        Assert.Contains("message", bad.Keys);
    }
}
