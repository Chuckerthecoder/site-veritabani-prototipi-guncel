using System.Data;
using System.Security.Claims;
using Dapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SitePrototipi.Api.Data;
using SitePrototipi.Api.Dtos;
using SitePrototipi.Api.Models;

namespace SitePrototipi.Api.Controllers;

[ApiController]
[Route("api/orders")]
[Authorize]
public sealed class OrdersController(IDbConnectionFactory connectionFactory) : ControllerBase
{
    [HttpPost]
    public async Task<ActionResult<CreateOrderResponse>> CreateOrder(CreateOrderRequest request)
    {
        var customerId = GetCustomerIdFromToken();
        if (customerId is null)
        {
            return Unauthorized();
        }

        if (request.Adet <= 0)
        {
            return BadRequest("Adet 0 veya negatif olamaz.");
        }

        using var connection = connectionFactory.CreateConnection();

        var orderId = await connection.ExecuteScalarAsync<int>(
            "sp_SiparisOlustur",
            new
            {
                musteriID = customerId.Value,
                urunID = request.UrunID,
                odemeTuru = request.OdemeTuru,
                adet = request.Adet
            },
            commandType: CommandType.StoredProcedure);

        return CreatedAtAction(nameof(GetMyOrders), new CreateOrderResponse(orderId));
    }

    [HttpGet("me")]
    public async Task<ActionResult<IEnumerable<OrderSummary>>> GetMyOrders()
    {
        var customerId = GetCustomerIdFromToken();
        if (customerId is null)
        {
            return Unauthorized();
        }

        using var connection = connectionFactory.CreateConnection();

        var orders = await connection.QueryAsync<OrderSummary>(
            """
            SELECT
                siparisID AS SiparisID,
                siparisTarihi AS SiparisTarihi,
                CAST(toplamTutar AS decimal(18,2)) AS ToplamTutar,
                odemeTuru AS OdemeTuru
            FROM siparis
            WHERE musteriID = @CustomerId
            ORDER BY siparisTarihi DESC;
            """,
            new { CustomerId = customerId.Value });

        return Ok(orders);
    }

    private int? GetCustomerIdFromToken()
    {
        var id = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(id, out var customerId) ? customerId : null;
    }
}
