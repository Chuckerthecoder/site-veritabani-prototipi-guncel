namespace SitePrototipi.Api.Models;

public sealed class Customer
{
    public int MusteriID { get; init; }
    public string Ad { get; init; } = string.Empty;
    public string Soyad { get; init; } = string.Empty;
    public string Mail { get; init; } = string.Empty;
    public string? SifreHash { get; init; }
    public string? Sehir { get; init; }
    public DateTime? KayitTarihi { get; init; }
}
