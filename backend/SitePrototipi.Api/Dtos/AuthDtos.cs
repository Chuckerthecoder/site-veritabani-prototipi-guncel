namespace SitePrototipi.Api.Dtos;

public sealed record RegisterCustomerRequest(
    string Ad,
    string Soyad,
    string Mail,
    string Password,
    string? Sehir);

public sealed record LoginRequest(string Mail, string Password);

public sealed record AuthResponse(
    string Token,
    DateTime ExpiresAt,
    int MusteriID,
    string Ad,
    string Soyad,
    string Mail);
