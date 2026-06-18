namespace SitePrototipi.Api.Dtos;

public sealed record CreateOrderRequest(
    int UrunID,
    string OdemeTuru,
    short Adet = 1);

public sealed record CreateOrderResponse(int SiparisID);
