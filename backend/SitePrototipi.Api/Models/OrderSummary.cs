namespace SitePrototipi.Api.Models;

public sealed class OrderSummary
{
    public int SiparisID { get; init; }
    public DateTime SiparisTarihi { get; init; }
    public decimal ToplamTutar { get; init; }
    public string? OdemeTuru { get; init; }
}
