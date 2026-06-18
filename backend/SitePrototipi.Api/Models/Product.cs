namespace SitePrototipi.Api.Models;

public sealed class Product
{
    public int UrunID { get; init; }
    public string UrunAdi { get; init; } = string.Empty;
    public decimal UrunFiyat { get; init; }
    public short UrunStok { get; init; }
    public int? KategoriID { get; init; }
    public string? KategoriAdi { get; init; }
    public int? SaticiID { get; init; }
    public string? SaticiAdi { get; init; }
}
