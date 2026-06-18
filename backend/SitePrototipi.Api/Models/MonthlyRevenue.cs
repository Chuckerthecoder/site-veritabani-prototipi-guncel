namespace SitePrototipi.Api.Models;

public sealed class MonthlyRevenue
{
    public int Yil { get; init; }
    public int Ay { get; init; }
    public string AyAdi { get; init; } = string.Empty;
    public int SiparisSayisi { get; init; }
    public decimal AylikCiro { get; init; }
}
