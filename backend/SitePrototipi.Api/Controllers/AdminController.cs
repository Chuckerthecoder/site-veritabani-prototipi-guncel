using System.Security.Claims;
using Dapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SitePrototipi.Api.Data;
using SitePrototipi.Api.Models;

namespace SitePrototipi.Api.Controllers;

[ApiController]
[Route("api/admin/stats")]
[Authorize]
public sealed class AdminController(IDbConnectionFactory connectionFactory) : ControllerBase
{
    [HttpGet("monthly-revenue")]
    public async Task<ActionResult<IEnumerable<MonthlyRevenue>>> GetMonthlyRevenue()
    {
        if (!IsAdmin())
        {
            return Forbid();
        }

        using var connection = connectionFactory.CreateConnection();
        var stats = await connection.QueryAsync<MonthlyRevenue>(
            """
            SELECT
                YEAR(siparisTarihi) AS Yil,
                MONTH(siparisTarihi) AS Ay,
                DATENAME(MONTH, siparisTarihi) AS AyAdi,
                COUNT(*) AS SiparisSayisi,
                CAST(SUM(toplamTutar) AS decimal(18,2)) AS AylikCiro
            FROM siparis
            GROUP BY YEAR(siparisTarihi), MONTH(siparisTarihi), DATENAME(MONTH, siparisTarihi)
            ORDER BY Yil, Ay;
            """);

        return Ok(stats);
    }

    [HttpGet("top-products")]
    public async Task<ActionResult<IEnumerable<TopProductStat>>> GetTopProducts()
    {
        if (!IsAdmin())
        {
            return Forbid();
        }

        using var connection = connectionFactory.CreateConnection();
        var stats = await connection.QueryAsync<TopProductStat>(
            """
            SELECT TOP 10
                u.urunID AS UrunID,
                u.urunAdi AS UrunAdi,
                k.kategoriAdi AS KategoriAdi,
                SUM(sd.adet) AS ToplamSatilanAdet,
                CAST(SUM(sd.adet * sd.fiyat) AS decimal(18,2)) AS ToplamCiro
            FROM urun u
            INNER JOIN siparisDetay sd ON u.urunID = sd.urunID
            INNER JOIN kategori k ON u.kategoriID = k.kategoriID
            GROUP BY u.urunID, u.urunAdi, k.kategoriAdi
            ORDER BY ToplamSatilanAdet DESC;
            """);

        return Ok(stats);
    }

    private bool IsAdmin()
    {
        return User.FindFirstValue(ClaimTypes.Email) == "admin@siteprototipi.com";
    }
}
