namespace SitePrototipi.Api.Models;

public sealed class TopProductStat
{
    public int UrunID { get; init; }
    public string UrunAdi { get; init; } = string.Empty;
    public string KategoriAdi { get; init; } = string.Empty;
    public int ToplamSatilanAdet { get; init; }
    public decimal ToplamCiro { get; init; }
}
