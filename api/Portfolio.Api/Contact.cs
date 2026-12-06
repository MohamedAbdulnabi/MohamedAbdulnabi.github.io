using System.Net.Mail;
using System.Text.Json;

namespace Portfolio.Api;

public sealed record ContactRequest(string? Name, string? Email, string? Message, string? Website);

public sealed record ContactMessage(DateTimeOffset ReceivedAt, string Name, string Email, string Message);

public sealed class ContactOptions
{
    /// <summary>Where the default sink appends accepted messages, one JSON object per line.</summary>
    public string StoragePath { get; set; } = "data/messages.jsonl";

    /// <summary>How many messages one client address may send per minute.</summary>
    public int PermitLimitPerMinute { get; set; } = 5;

    /// <summary>Browser origins allowed to call the API, for example the static site's address.</summary>
    public string[] AllowedOrigins { get; set; } = [];
}

/// <summary>Where accepted messages go. Replace it to send an email or post to a chat without touching the endpoint.</summary>
public interface IContactSink
{
    Task SaveAsync(ContactMessage message, CancellationToken cancellationToken);
}

public sealed class FileContactSink(Microsoft.Extensions.Options.IOptions<ContactOptions> options) : IContactSink
{
    private static readonly SemaphoreSlim Gate = new(1, 1);

    public async Task SaveAsync(ContactMessage message, CancellationToken cancellationToken)
    {
        var path = options.Value.StoragePath;
        var directory = Path.GetDirectoryName(Path.GetFullPath(path));
        if (!string.IsNullOrEmpty(directory))
        {
            Directory.CreateDirectory(directory);
        }

        var line = JsonSerializer.Serialize(message) + Environment.NewLine;

        await Gate.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            await File.AppendAllTextAsync(path, line, cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            Gate.Release();
        }
    }
}

public static class ContactValidator
{
    public const int MaxEmailLength = 254;

    public static Dictionary<string, string[]> Validate(ContactRequest request)
    {
        var errors = new Dictionary<string, string[]>();

        var name = request.Name?.Trim() ?? string.Empty;
        if (name.Length is < 2 or > 100)
        {
            errors["name"] = ["Name must be between 2 and 100 characters."];
        }

        if (!IsValidEmail(request.Email?.Trim()))
        {
            errors["email"] = ["Email must be a valid address."];
        }

        var message = request.Message?.Trim() ?? string.Empty;
        if (message.Length is < 10 or > 2000)
        {
            errors["message"] = ["Message must be between 10 and 2000 characters."];
        }

        return errors;
    }

    private static bool IsValidEmail(string? value)
    {
        if (string.IsNullOrEmpty(value) || value.Length > MaxEmailLength)
        {
            return false;
        }

        // MailAddress accepts display names such as "Sara <a@b.c>", so the parsed address must equal the input.
        return MailAddress.TryCreate(value, out var address)
            && address.Address == value
            && value.Contains('.', StringComparison.Ordinal);
    }
}
